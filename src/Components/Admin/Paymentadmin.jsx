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
  Button,
} from "@mui/material";

// Sample payment data
const payments = [
  {
    id: 201,
    buyer: "Alice Johnson",
    seller: "GreenFarms",
    product: "Organic Apples",
    amount: 840,
    paymentStatus: "Paid",
    date: "2025-09-27",
  },
  {
    id: 202,
    buyer: "Bob Smith",
    seller: "VeggieWorld",
    product: "Fresh Carrots",
    amount: 800,
    paymentStatus: "Paid",
    date: "2025-09-26",
  },
  {
    id: 203,
    buyer: "Charlie Brown",
    seller: "NutriDairy",
    product: "Almond Milk",
    amount: 720,
    paymentStatus: "Refunded",
    date: "2025-09-25",
  },
];

// Sample returns data
const returns = [
  {
    id: 301,
    buyer: "Alice Johnson",
    seller: "GreenFarms",
    product: "Organic Apples",
    reason: "Damaged on delivery",
    returnStatus: "Requested",
    date: "2025-09-27",
  },
  {
    id: 302,
    buyer: "Charlie Brown",
    seller: "NutriDairy",
    product: "Almond Milk",
    reason: "Wrong item received",
    returnStatus: "Completed",
    date: "2025-09-25",
  },
];

const Paymentadmin = () => {
  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}
      >
        Payment Management
      </Typography>

      {/* Refunds / Payments Table */}
      <Typography variant="h6" sx={{ mb: 1, mt: 2 }}>
        <b>Payments & Refunds</b>
      </Typography>
      <TableContainer component={Paper} sx={{ mb: 5 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Buyer</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Amount (₹)</TableCell>
              <TableCell>Payment Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell>{payment.id}</TableCell>
                <TableCell>{payment.buyer}</TableCell>
                <TableCell>{payment.seller}</TableCell>
                <TableCell>{payment.product}</TableCell>
                <TableCell>₹{payment.amount}</TableCell>
                <TableCell>{payment.paymentStatus}</TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      mr: 1,
                      backgroundColor: "#4caf50",
                      "&:hover": { backgroundColor: "#45a049" },
                    }}
                  >
                    Release
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      backgroundColor: "#f44336",
                      "&:hover": { backgroundColor: "#d32f2f" },
                    }}
                  >
                    Refund
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Returns Table */}
      <Typography variant="h6" sx={{ mb: 1, mt: 2 }}>
        <b>Returns</b>
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Buyer</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Reason</TableCell>
              <TableCell>Return Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {returns.map((ret) => (
              <TableRow key={ret.id}>
                <TableCell>{ret.id}</TableCell>
                <TableCell>{ret.buyer}</TableCell>
                <TableCell>{ret.seller}</TableCell>
                <TableCell>{ret.product}</TableCell>
                <TableCell>{ret.reason}</TableCell>
                <TableCell>{ret.returnStatus}</TableCell>
                <TableCell>{ret.date}</TableCell>
                <TableCell>
                  {ret.returnStatus === "Requested" ? (
                    <>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          mr: 1,
                          backgroundColor: "#1976d2",
                          "&:hover": { backgroundColor: "#115293" },
                        }}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          backgroundColor: "#9e9e9e",
                          "&:hover": { backgroundColor: "#616161" },
                        }}
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    <Typography sx={{ color: "green" }}>Completed</Typography>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Paymentadmin;
