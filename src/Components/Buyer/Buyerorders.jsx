import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Typography, Paper, Box, Chip, Avatar } from "@mui/material";

function Buyerorders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || !token) return;

      try {
        const res = await axios.get(`http://localhost:4500/api/orders/${user._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data.orders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, [user, token]);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        <b>My Orders</b>
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {orders.length === 0 ? (
          <Typography>No orders yet.</Typography>
        ) : (
          orders.map((order) => (
            <Paper
              key={order._id}
              sx={{
                p: 3,
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Avatar
                variant="square"
                src={order.products[0]?.productId?.image || ""}
                alt={order.products[0]?.productId?.name || "Product"}
                sx={{ width: 100, height: 100 }}
              />

              <Box sx={{ flex: 1, ml: 2 }}>
                <Typography variant="subtitle1">
                  <strong>Order ID:</strong> {order._id}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Product:</strong> {order.products[0]?.productId?.name}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Quantity:</strong> {order.products[0]?.quantity}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Price:</strong> ₹{order.totalAmount}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Order Date:</strong>{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Chip
                  label={order.status}
                  color={getStatusColor(order.status)}
                  sx={{ fontWeight: "bold", fontSize: 14 }}
                />
              </Box>
            </Paper>
          ))
        )}
      </Box>
    </Container>
  );
}

export default Buyerorders;
