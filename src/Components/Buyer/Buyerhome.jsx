import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Box,
  Button,
  IconButton,
  Grid,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const categories = [
  { name: "Fruits", image: "https://www.freshproduce.com/siteassets/images/large-tile-images/cartonsoffruit.jpg" },
  { name: "Vegetables", image: "http://1.bp.blogspot.com/-n1V82Zl9Ph8/UgMmI9BJGZI/AAAAAAAAASM/tVFJwlLb7Mc/s1600/veg.jpg" },
  { name: "Grains", image: "https://union.ces.ncsu.edu/wp-content/uploads/2020/10/askwell-wholegrains-superJumbo.jpg" },
  { name: "Spices", image: "https://images5.alphacoders.com/337/337294.jpg" },
  { name: "Dry Fruits", image: "https://assets-cdn.kathmandupost.com/uploads/source/news/2019/money/p13%20dry%20fruit_web.jpg" },
];


function parseJwt(token) {
  try { return JSON.parse(atob(token.split(".")[1])); } catch (e) { return null; }
}

const BuyerHome = () => {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:4500/api/products/all"); // your backend endpoint
        setProducts(res.data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

 
  useEffect(() => {
    const fetchWishlistCart = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const userId = parseJwt(token).id;

        const wishlistRes = await axios.get(`http://localhost:4500/api/users/wishlist/${userId}`);
        const cartRes = await axios.get(`http://localhost:4500/api/users/cart/${userId}`);

        setWishlist(wishlistRes.data.wishlist || []);
        setCart(cartRes.data.cart || []);
      } catch (error) {
        console.error("Error fetching wishlist/cart:", error);
      }
    };
    fetchWishlistCart();
  }, []);

 
  const addToWishlist = async (product) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");
      const userId = parseJwt(token).id;

      await axios.post("http://localhost:4500/api/users/wishlist/add", {
        userId,
        product: { productId: product._id, name: product.name, price: product.price, image: product.image },
      });

      setWishlist([...wishlist, { productId: product._id, name: product.name, price: product.price, image: product.image }]);
      alert(`${product.name} added to wishlist ❤️`);
    } catch (error) {
      console.error(error);
      alert("Failed to add to wishlist");
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");
      const userId = parseJwt(token).id;

      await axios.put(`http://localhost:4500/api/users/wishlist/${userId}/remove`, { productId });
      setWishlist(wishlist.filter(item => item.productId !== productId));
    } catch (error) {
      console.error(error);
      alert("Failed to remove from wishlist");
    }
  };

 
  const handleAddToCart = async (product) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");
      const userId = parseJwt(token).id;

      await axios.post("http://localhost:4500/api/users/cart/add", {
        userId,
        product: { productId: product._id, name: product.name, price: product.price, image: product.image },
      });

      setCart([...cart, { productId: product._id, name: product.name, price: product.price, image: product.image, qty: 1 }]);
      alert(`${product.name} added to cart 🛒`);
    } catch (error) {
      console.error(error);
      alert("Failed to add to cart");
    }
  };

  const handleBuyNow = (product) => {
    localStorage.setItem("buynow", JSON.stringify(product));
    navigate("/buyer/buynow");
  };

  const displayedProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : products;

  return (
    <>
      
      <Box sx={{ position: "relative", height: "85vh", backgroundImage: "url('https://i.pinimg.com/1200x/bb/85/56/bb8556769289d7ca297634aa9d8ffda0.jpg')", backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center", color: "white", textAlign: "center" }}>
        <Box sx={{ backgroundColor: "rgba(0,0,0,0.5)", p: 4, borderRadius: 2 }}>
          <Typography variant="h2" fontWeight="bold">Welcome to CropCart</Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>Fresh Farm Produce Delivered to Your Doorstep</Typography>
          <Button variant="contained" color="success" size="large" sx={{ mt: 3, backgroundColor:"#D96C45"}}>Shop Now</Button>
        </Box>
      </Box>

      
      <Container sx={{ mt: 8, mb: 6 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ mb: 6 }}><b>Shop by Categories</b></Typography>
        <Grid container spacing={3} justifyContent="center">
          {categories.map((cat, idx) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
              <Card onClick={() => setSelectedCategory(cat.name)} sx={{ height: 200, width: "20%", minWidth: "200px", display: "flex", flexDirection: "column", cursor: "pointer", transition: "transform 0.3s, box-shadow 0.3s", "&:hover": { transform: "scale(1.05)", boxShadow: 6 } }}>
                <CardMedia component="img" image={cat.image} alt={cat.name} sx={{ height: 200, objectFit: "cover" }} />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6" fontWeight="bold">{cat.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

   
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ mb: 6 }}>
          <b>{selectedCategory ? `${selectedCategory} Products` : "Featured Products"}</b>
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
          {displayedProducts.map((prod) => {
            const inWishlist = wishlist.some(item => item.productId === prod._id);
            return (
              <Box key={prod._id} sx={{ width: "26%", minWidth: "250px" }}>
                <Card sx={{ height: 350, display: "flex", flexDirection: "column", transition: "transform 0.3s, box-shadow 0.3s", "&:hover": { transform: "scale(1.03)", boxShadow: 6 } }}>
                  <CardMedia component="img" image={prod.image} alt={prod.name} sx={{ height: 150, objectFit: "contain" }} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">{prod.name}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" }}>
                      {prod.description}
                    </Typography>
                    <Typography variant="subtitle1" color="primary" sx={{ mt: 1 }}>₹{prod.price}</Typography>
                  </CardContent>

                  <Box sx={{ display: "flex", justifyContent: "space-around", p: 1 }}>
                    <Button variant="contained" color="primary" size="small" onClick={() => handleBuyNow(prod)}>Buy Now</Button>
                    <Button variant="contained" color="secondary" size="small" onClick={() => handleAddToCart(prod)}>Add to Cart</Button>
                    <IconButton color={inWishlist ? "error" : "default"} onClick={() => inWishlist ? removeFromWishlist(prod._id) : addToWishlist(prod)}>
                      {inWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    </IconButton>
                  </Box>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Container>
    </>
  );
};

export default BuyerHome;
