import React from "react";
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
  Button
} from "@mui/material";

// Sample orders data
const orders = [
  {
    id: 101,
    customer: "Alice",
    product: "Organic Apples",
    seller: "GreenFarms",
    quantity: 3,
    total: 840,
    status: "Pending",
    date: "2025-09-27"
  },
  {
    id: 102,
    customer: "Smith",
    product: "Fresh Carrots",
    seller: "VeggieWorld",
    quantity: 5,
    total: 800,
    status: "Shipped",
    date: "2025-09-26"
  },
  {
    id: 103,
    customer: "Charlie",
    product: "Almond Milk",
    seller: "NutriDairy",
    quantity: 2,
    total: 720,
    status: "Delivered",
    date: "2025-09-25"
  },
  {
    id: 104,
    customer: "Das",
    product: "Milk",
    seller: "DairyTales",
    quantity: 4,
    total: 960,
    status: "Cancelled",
    date: "2025-09-24"
  }
];

const Orderadmin = () => {
  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}
      >
        Orders Overview
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ maxWidth: 1200, margin: "0 auto" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Total (₹)</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{order.seller}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>₹{order.total}</TableCell>
                <TableCell>{order.status}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    sx={{
                      mr: 1,
                      backgroundColor: "#4caf50",
                      "&:hover": { backgroundColor: "#45a049" }
                    }}
                    size="small"
                  >
                    Update
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#f44336",
                      "&:hover": { backgroundColor: "#d32f2f" }
                    }}
                    size="small"
                  >
                    Cancel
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

export default Orderadmin;
