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
  Chip,
  MenuItem,
  Select,
} from "@mui/material";

// Dummy Orders Data
const dummyOrders = [
  {
    id: "ORD001",
    customer: "Rahul Sharma",
    product: "Coconut",
    quantity: 10,
    total: "₹600",
    status: "Pending",
    date: "2025-09-30",
  },
  {
    id: "ORD002",
    customer: "Ananya Singh",
    product: "Black Pepper",
    quantity: 2,
    total: "₹240",
    status: "Shipped",
    date: "2025-09-29",
  },
  {
    id: "ORD003",
    customer: "Vikram Rao",
    product: "Cashew Nut",
    quantity: 5,
    total: "₹900",
    status: "Delivered",
    date: "2025-09-28",
  },
];

const statusColors = {
  Pending: "warning",
  Shipped: "info",
  Delivered: "success",
  Cancelled: "error",
};

const SellerOrders = () => {
  const [orders, setOrders] = useState(dummyOrders);

  const handleStatusChange = (id, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom textAlign={"center"}>
        <b> Orders</b>
      </Typography>

      <TableContainer component={Paper}>
        <Table

          sx={{
            "& .MuiTableHead-root": {
              backgroundColor: "#D96C45", 
            },
            "& .MuiTableCell-head": {
              color: "white", 
              fontWeight: "bold",
            },
          }}
        >

          <TableHead>
            <TableRow>
              <TableCell><strong>Order ID</strong></TableCell>
              <TableCell><strong>Customer</strong></TableCell>
              <TableCell><strong>Product</strong></TableCell>
              <TableCell><strong>Quantity</strong></TableCell>
              <TableCell><strong>Total</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>{order.total}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                  <Chip
                    label={order.status}
                    color={statusColors[order.status]}
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Select
                    size="small"
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    sx={{ mr: 1, minWidth: 120 }}
                  >
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Shipped">Shipped</MenuItem>
                    <MenuItem value="Delivered">Delivered</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                  </Select>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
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

export default SellerOrders;

