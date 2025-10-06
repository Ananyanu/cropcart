import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
} from "@mui/material";

const SellerHome = () => {
  
  const metrics = [
    { title: "Total Products", value: 34 },
    { title: "Total Orders", value: 120 },
    { title: "Pending Payments", value: 5 },
    { title: "Returns/Refunds", value: 2 },
    { title: "Ratings & Feedback", value: 4.5 },
  ];

  
  const recentOrders = [
    { id: "ORD001", customer: "John Doe", status: "Pending", amount: "$120" },
    { id: "ORD002", customer: "Jane Smith", status: "Shipped", amount: "$90" },
    { id: "ORD003", customer: "Alex Johnson", status: "Delivered", amount: "$50" },
    { id: "ORD004", customer: "Mary Lee", status: "Pending", amount: "$30" },
  ];


  const topProducts = [
    { name: "Apple", unitsSold: 50 },
    { name: "Banana", unitsSold: 40 },
    { name: "Carrot", unitsSold: 30 },
    { name: "Tomato", unitsSold: 20 },
    { name: "Potato", unitsSold: 10 },
  ];

  return (
    <Box sx={{ p: 3 }}>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {metrics.map((metric) => (
          <Grid item xs={12} sm={6} md={2} key={metric.title}>
            <Card sx={{ backgroundColor: "#e0f2f1" }}>
              <CardContent>
                <Typography variant="h6">{metric.title}</Typography>
                <Typography variant="h5">{metric.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Recent Orders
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
                <TableCell>Order ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

     
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Top Products
        </Typography>
        <Grid container spacing={2}>
          {topProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.name}>
              <Card>
                <CardContent>
                  <Typography variant="subtitle1">{product.name}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={(product.unitsSold / 50) * 100}
                    sx={{ mt: 1 }}
                  />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Units Sold: {product.unitsSold}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default SellerHome;
