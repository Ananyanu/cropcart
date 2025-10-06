import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
} from "@mui/material";


const summary = [
  { title: "Total Earnings", value: "₹1,20,000" },
  { title: "Pending Payouts", value: "₹15,000" },
  { title: "Completed Payouts", value: "₹1,05,000" },
];


const transactions = [
  {
    id: "TXN1001",
    orderId: "ORD2001",
    customer: "Rahul Sharma",
    product: "Cashew Nuts",
    amount: "₹1,800",
    payout: "₹1,800",
    status: "Paid",
    date: "2025-09-20",
    mode: "Bank Transfer",
  },
  {
    id: "TXN1002",
    orderId: "ORD2002",
    customer: "Priya Verma",
    product: "Black Pepper",
    amount: "₹1,200",
    payout: "₹1,200",
    status: "Pending",
    date: "2025-09-22",
    mode: "UPI",
  },
  {
    id: "TXN1003",
    orderId: "ORD2003",
    customer: "Amit Kumar",
    product: "Coconut",
    amount: "₹600",
    payout: "₹600",
    status: "Paid",
    date: "2025-09-25",
    mode: "Bank Transfer",
  },
];

const SellerPayments = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Seller Payments
      </Typography>

      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summary.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ bgcolor: "#f5f5f5" }}>
              <CardContent>
                <Typography variant="subtitle1" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h6">{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    
      <Paper sx={{ width: "100%", overflowX: "auto" }}>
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
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff" }}>Transaction ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Order ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Customer</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Order Amount</TableCell>
              <TableCell sx={{ color: "#fff" }}>Final Payout</TableCell>
              <TableCell sx={{ color: "#fff" }}>Status</TableCell>
              <TableCell sx={{ color: "#fff" }}>Date</TableCell>
              <TableCell sx={{ color: "#fff" }}>Payment Mode</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((txn) => (
              <TableRow key={txn.id}>
                <TableCell>{txn.id}</TableCell>
                <TableCell>{txn.orderId}</TableCell>
                <TableCell>{txn.customer}</TableCell>
                <TableCell>{txn.product}</TableCell>
                <TableCell>{txn.amount}</TableCell>
                <TableCell>{txn.payout}</TableCell>
                <TableCell
                  sx={{
                    color:
                      txn.status === "Paid"
                        ? "green"
                        : txn.status === "Pending"
                        ? "orange"
                        : "red",
                    fontWeight: "bold",
                  }}
                >
                  {txn.status}
                </TableCell>
                <TableCell>{txn.date}</TableCell>
                <TableCell>{txn.mode}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default SellerPayments;

