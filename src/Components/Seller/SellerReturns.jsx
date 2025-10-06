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
  Button,
} from "@mui/material";


const summary = [
  { title: "Total Return Requests", value: 12 },
  { title: "Approved", value: 7 },
  { title: "Rejected", value: 3 },
  { title: "Pending", value: 2 },
];


const returns = [
  {
    id: "RET1001",
    orderId: "ORD2001",
    customer: "Rahul Sharma",
    product: "Cashew Nuts",
    quantity: 1,
    reason: "Damaged product",
    status: "Pending",
    requestDate: "2025-09-20",
    refundAmount: "₹1,800",
  },
  {
    id: "RET1002",
    orderId: "ORD2002",
    customer: "Priya Verma",
    product: "Black Pepper",
    quantity: 2,
    reason: "Wrong item delivered",
    status: "Approved",
    requestDate: "2025-09-21",
    refundAmount: "₹2,400",
  },
  {
    id: "RET1003",
    orderId: "ORD2003",
    customer: "Amit Kumar",
    product: "Coconut",
    quantity: 3,
    reason: "Not satisfied with quality",
    status: "Rejected",
    requestDate: "2025-09-22",
    refundAmount: "₹0",
  },
];

const SellerReturns = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Returns & Refunds
      </Typography>

      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summary.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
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
              <TableCell sx={{ color: "#fff" }}>Return ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Order ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Customer</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Quantity</TableCell>
              <TableCell sx={{ color: "#fff" }}>Reason</TableCell>
              <TableCell sx={{ color: "#fff" }}>Refund Amount</TableCell>
              <TableCell sx={{ color: "#fff" }}>Status</TableCell>
              <TableCell sx={{ color: "#fff" }}>Request Date</TableCell>
              <TableCell sx={{ color: "#fff" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {returns.map((ret) => (
              <TableRow key={ret.id}>
                <TableCell>{ret.id}</TableCell>
                <TableCell>{ret.orderId}</TableCell>
                <TableCell>{ret.customer}</TableCell>
                <TableCell>{ret.product}</TableCell>
                <TableCell>{ret.quantity}</TableCell>
                <TableCell>{ret.reason}</TableCell>
                <TableCell>{ret.refundAmount}</TableCell>
                <TableCell
                  sx={{
                    color:
                      ret.status === "Approved"
                        ? "green"
                        : ret.status === "Pending"
                        ? "orange"
                        : "red",
                    fontWeight: "bold",
                  }}
                >
                  {ret.status}
                </TableCell>
                <TableCell>{ret.requestDate}</TableCell>
                <TableCell>
                  {ret.status === "Pending" ? (
                    <>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        sx={{ mr: 1 }}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    "-"
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default SellerReturns;

