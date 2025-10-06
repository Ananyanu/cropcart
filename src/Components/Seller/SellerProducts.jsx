import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  Grid,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  Snackbar,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import axios from "axios";

const SellerProducts = () => {
  const [products, setProducts] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const sellerId = "seller123";
  const defaultProducts = [
    {
      _id: "1",
      name: "Organic Tomatoes",
      description: "Fresh red organic tomatoes from local farms.",
      price: 120,
      stock: 100,
      category: "Vegetables",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg",
    },
    {
      _id: "2",
      name: "Fresh Carrots",
      description: "Crunchy, farm-grown carrots rich in Vitamin A.",
      price: 90,
      stock: 80,
      category: "Vegetables",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Carrots.jpg",
    },
    {
      _id: "3",
      name: "Bananas",
      description: "Ripe yellow bananas packed with energy.",
      price: 60,
      stock: 120,
      category: "Fruits",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState({
    sellerId,
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: "",
  });


  const fetchProducts = async () => {
    try {
      const res = await axios.get(`http://localhost:4500/api/products/seller/${sellerId}`);
      if (res.data.products && res.data.products.length > 0) {
        setProducts(res.data.products);
      } else {
        setProducts(defaultProducts);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts(defaultProducts);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setCurrentProduct({ ...currentProduct, [e.target.name]: e.target.value });
  };

  const handleOpen = (product = null) => {
    if (product) {
      setCurrentProduct(product);
      setEditMode(true);
    } else {
      setCurrentProduct({
        sellerId,
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image: "",
      });
      setEditMode(false);
    }
    setOpenDialog(true);
  };


  const handleClose = () => setOpenDialog(false);

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };


  const handleSave = async () => {
    try {
      if (editMode) {
        await axios.put(`http://localhost:4500/api/products/${currentProduct._id}`, currentProduct);
        showSnackbar("✅ Product updated successfully");
      } else {
        await axios.post("http://localhost:4500/api/products", currentProduct);
        showSnackbar("✅ Product added successfully");
      }
      fetchProducts();
      handleClose();
    } catch (error) {
      console.error("Error saving product:", error);
      showSnackbar("❌ Error saving product", "error");
    }
  };


  const confirmDelete = (id) => {
    setDeleteConfirm({ open: true, id });
  };


  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:4500/api/products/${deleteConfirm.id}`);
      showSnackbar("🗑️ Product deleted successfully");
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      showSnackbar("❌ Error deleting product", "error");
    }
    setDeleteConfirm({ open: false, id: null });
  };

  return (
    <Container sx={{ mt: 5, mb: 7, marginRight: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign={'justify'}>
        <b>Seller Dashboard</b>
      </Typography>

      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>

            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
//               {product.image && (
                <CardMedia
                  component="img"
                  height="180"
                  image={product.image}
                  alt={product.name}
                />
              )}
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.description}
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                  ₹{product.price} | Stock: {product.stock}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Category: {product.category || "Uncategorized"}
                </Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained"
                  size="small"
                  color="primary"
                  onClick={() => handleOpen(product)}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  color="error"
                  onClick={() => confirmDelete(product._id)}
                >
                  Delete
                </Button>

              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>


      <Fab
        color="primary"
        aria-label="add"
        onClick={() => handleOpen()}
        sx={{
          position: "fixed",
          bottom: 40,
          right: 40,
          backgroundColor: "#1976d2",
          "&:hover": { backgroundColor: "#1565c0" },
        }}
      >
        <AddIcon />
      </Fab>


      <Dialog open={openDialog} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField label="Name" name="name" value={currentProduct.name} onChange={handleChange} required />
            <TextField label="Description" name="description" value={currentProduct.description} onChange={handleChange} />
            <TextField label="Price" name="price" type="number" value={currentProduct.price} onChange={handleChange} required />
            <TextField label="Stock" name="stock" type="number" value={currentProduct.stock} onChange={handleChange} required />
            <TextField label="Category" name="category" value={currentProduct.category} onChange={handleChange} />
            <TextField label="Image URL" name="image" value={currentProduct.image} onChange={handleChange} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            {editMode ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>


      <Dialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, id: null })}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1, color: "#d32f2f" }}>
          <WarningAmberRoundedIcon color="error" /> Warning
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to <strong>delete this product</strong>? <br />
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            variant="outlined"
            onClick={() => setDeleteConfirm({ open: false, id: null })}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            variant="contained"
            color="error"
            sx={{
              textTransform: "none",
              backgroundColor: "#d32f2f",
              "&:hover": { backgroundColor: "#b71c1c" },
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>


      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default SellerProducts;
