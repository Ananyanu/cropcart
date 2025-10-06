import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import axios from "axios";


function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    return null;
  }
}

const BuyerWishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const userId = token ? parseJwt(token).id : null;

  useEffect(() => {
    if (!userId) return;
    fetchWishlist();
  }, [userId]);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4500/api/users/wishlist/${userId}`
      );
      if (res.data.success) {
        setWishlist(res.data.wishlist || []);
      }
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await axios.put(
        `http://localhost:4500/api/users/wishlist/${userId}/remove`,
        { productId }
      );
      setWishlist(wishlist.filter((p) => p.productId === productId ? false : true));
    } catch (error) {
      console.error("Failed to remove from wishlist:", error);
    }
  };

  const moveToCart = async (product) => {
    try {
      await axios.post("http://localhost:4500/api/users/cart/add", {
        userId,
        product,
      });

      await axios.put(
        `http://localhost:4500/api/users/wishlist/${userId}/remove`,
        { productId: product.productId }
      );
      setWishlist(wishlist.filter((p) => p.productId !== product.productId));
      alert(`${product.name} moved to cart`);
    } catch (error) {
      console.error("Failed to move to cart:", error);
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        My Wishlist
      </Typography>

      {loading ? (
        <Typography align="center">Loading wishlist...</Typography>
      ) : wishlist.length === 0 ? (
        <Typography align="center">Your wishlist is empty 💔</Typography>
      ) : (
        <Grid container spacing={3}>
          {wishlist.map((product) => (
            <Grid item xs={12} md={4} key={product.productId}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                />
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography>₹{product.price}</Typography>
                  <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => moveToCart(product)}
                    >
                      Move to Cart
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => removeFromWishlist(product.productId)}
                    >
                      Remove
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default BuyerWishlist;





