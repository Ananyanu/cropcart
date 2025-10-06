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
  LinearProgress,
} from "@mui/material";

// Summary data
const summary = [
  { title: "Total Sales", value: "₹1,20,000" },
  { title: "Total Orders", value: 150 },
  { title: "Total Returns", value: 12 },
  { title: "Pending Payouts", value: "₹15,000" },
];

// Dummy product sales data
const productSales = [
  { product: "Cashew Nuts", sales: 50000 },
  { product: "Black Pepper", sales: 30000 },
  { product: "Coconut", sales: 20000 },
  { product: "Apple", sales: 15000 },
  { product: "Banana", sales: 10000 },
];

// Dummy returns table
const returns = [
  { id: "RET1001", product: "Cashew Nuts", quantity: 1, status: "Approved" },
  { id: "RET1002", product: "Black Pepper", quantity: 2, status: "Pending" },
  { id: "RET1003", product: "Coconut", quantity: 1, status: "Rejected" },
];

const SellerReports = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom textAlign={"center"}>
       <b>Seller Reports</b> 
      </Typography>

      {/* Summary Cards */}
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

     
      <Typography variant="h6" sx={{ mb: 2 }}>
        Product-wise Sales
      </Typography>
      <Paper sx={{ width: "100%", mb: 4 }}>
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
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Sales Amount</TableCell>
              <TableCell sx={{ color: "#fff" }}>Performance</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productSales.map((prod) => (
              <TableRow key={prod.product}>
                <TableCell>{prod.product}</TableCell>
                <TableCell>₹{prod.sales}</TableCell>
                <TableCell>
                  <LinearProgress
                    variant="determinate"
                    value={(prod.sales / 50000) * 100}
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

    
      <Typography variant="h6" sx={{ mb: 2 }}>
        Recent Returns
      </Typography>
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
          }}>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff" }}>Return ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Quantity</TableCell>
              <TableCell sx={{ color: "#fff" }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {returns.map((ret) => (
              <TableRow key={ret.id}>
                <TableCell>{ret.id}</TableCell>
                <TableCell>{ret.product}</TableCell>
                <TableCell>{ret.quantity}</TableCell>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default SellerReports;
