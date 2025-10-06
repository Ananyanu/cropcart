import React, { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Divider,
} from "@mui/material";
import axios from "axios";

// JWT parser
function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    return null;
  }
}

const BuyerCart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const token = localStorage.getItem("token");
  const userId = token ? parseJwt(token).id : null;

  useEffect(() => {
    if (!userId) return;
    fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4500/api/users/cart/${userId}`
      );
      if (res.data.success) {
        setCart(res.data.cart || []);
        calculateTotal(res.data.cart || []);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (cartItems) => {
    const totalValue = cartItems.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
    setTotal(totalValue);
  };

  const removeFromCart = async (productId) => {
    try {
      await axios.put(
        `http://localhost:4500/api/users/cart/${userId}/remove`,
        { productId }
      );
      const updated = cart.filter((p) => p.productId !== productId);
      setCart(updated);
      calculateTotal(updated);
    } catch (error) {
      console.error("Failed to remove from cart:", error);
    }
  };

  const increaseQty = async (product) => {
    try {
      await axios.post("http://localhost:4500/api/users/cart/add", {
        userId,
        product,
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to increase quantity:", error);
    }
  };

  const decreaseQty = async (product) => {
    if (product.qty <= 1) return;
    try {
      await axios.put(`http://localhost:4500/api/users/cart/${userId}/remove`, {
        productId: product.productId,
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to decrease quantity:", error);
    }
  };

  const handleCheckout = () => {
    alert("Proceeding to payment...");
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
       <b> My Cart</b> 
      </Typography>

      {loading ? (
        <Typography align="center">Loading cart...</Typography>
      ) : cart.length === 0 ? (
        <Typography align="center">Your cart is empty 🛒</Typography>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              {cart.map((product) => (
                <Grid item xs={12} key={product.productId}>
                  <Card sx={{ display: "flex", alignItems: "center" }}>
                    <CardMedia
                      component="img"
                      sx={{ width: 120, height: 120, objectFit: "cover" }}
                      image={product.image}
                      alt={product.name}
                    />
                    <CardContent sx={{ flex: 1 }}>
                      <Typography variant="h6">{product.name}</Typography>
                      <Typography>₹{product.price}</Typography>

                      <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => decreaseQty(product)}
                        >
                          -
                        </Button>
                        <Typography sx={{ mx: 2 }}>{product.qty || 1}</Typography>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => increaseQty(product)}
                        >
                          +
                        </Button>
                      </Box>

                      <Button
                        color="error"
                        sx={{ mt: 1 }}
                        onClick={() => removeFromCart(product.productId)}
                      >
                        Remove
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2 }}>
              <Typography variant="h6">Order Summary</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography>Total Items: {cart.length}</Typography>
              <Typography>Total Amount: ₹{total.toFixed(2)}</Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleCheckout}
              >
                Proceed to Payment
              </Button>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default BuyerCart;
