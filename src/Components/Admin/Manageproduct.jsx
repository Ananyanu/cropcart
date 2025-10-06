import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Avatar
} from "@mui/material";

const initialProducts = [
  {
    id: 1,
    name: "Organic Apples",
    category: "Fruits",
    price: 280,
    seller: "Farmer John",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 2,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 160,
    seller: "Veggie Delight",
    image: "https://thumbs.dreamstime.com/b/fresh-carrots-5157166.jpg"
  },
  {
    id: 3,
    name: "Almond Milk",
    category: "Dairy Alternative",
    price: 360,
    seller: "Healthy Choice",
    image: "https://blog.thenibble.com/wp-content/uploads/almond-milk-juicequeen-230.jpg"
  },
  {
    id: 4,
    name: "Wheat",
    category: "Grains",
    price: 240,
    seller: "Grains Shop",
    image: "https://www.mysouthernhealth.com/wp-content/uploads/2016/09/whole_grain_FEATURE_shutterstock_268572185-scaled.jpg"
  },
];

const Manageproduct = () => {
  const [products, setProducts] = useState(initialProducts);

  const handleEdit = (id) => {
    const product = products.find(p => p.id === id);
    alert(`Edit product: ${product.name}`);
    // You can open a dialog or navigate to edit form here
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}
      >
        Manage Products
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ maxWidth: 1000, margin: "0 auto" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price (₹)</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <Avatar
                    variant="rounded"
                    src={product.image}
                    alt={product.name}
                    sx={{ width: 56, height: 56 }}
                  />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>₹{product.price}</TableCell>
                <TableCell>{product.seller}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    sx={{ mr: 1, backgroundColor: "#4caf50", "&:hover": { backgroundColor: "#45a049" } }}
                    size="small"
                    onClick={() => handleEdit(product.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    sx={{ backgroundColor: "#f44336", "&:hover": { backgroundColor: "#d32f2f" } }}
                    size="small"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Manageproduct;
