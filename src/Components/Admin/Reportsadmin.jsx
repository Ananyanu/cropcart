import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const Reportsadmin = () => {
  const [tabIndex, setTabIndex] = useState(0);

  // Sample Data
  const salesData = [
    { date: "2025-09-22", revenue: 5000 },
    { date: "2025-09-23", revenue: 7000 },
    { date: "2025-09-24", revenue: 6500 },
    { date: "2025-09-25", revenue: 9000 },
    { date: "2025-09-26", revenue: 8000 },
  ];

  const topProducts = [
    { product: "Organic Apples", sold: 120 },
    { product: "Fresh Carrots", sold: 80 },
    { product: "Almond Milk", sold: 100 },
  ];

  const topSellers = [
    { seller: "GreenFarm", sales: 100 },
    { seller: "NutriDairy", sales: 50 },
    { seller: "BakeryHouse", sales: 40 },
  ];

  const refunds = [
    {
      id: 201,
      buyer: "Alice Johnson",
      product: "Organic Apples",
      amount: 840,
      status: "Refunded",
    },
    {
      id: 203,
      buyer: "Charlie Brown",
      product: "Almond Milk",
      amount: 720,
      status: "Pending",
    },
  ];

  const feedback = [
    { product: "Organic Apples", rating: 4.5, negative: 2 },
    { product: "Fresh Carrots", rating: 4, negative: 3 },
    { product: "Almond Milk", rating: 4.7, negative: 1 },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}
      >
        Admin Reports
      </Typography>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabIndex}
          onChange={(e, newValue) => setTabIndex(newValue)}
          centered
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="Sales Overview" />
          <Tab label="Top Products" />
          <Tab label="Top Sellers" />
          <Tab label="Refunds & Returns" />
          <Tab label="Feedback & Ratings" />
        </Tabs>
      </Paper>

      {/* Tab Panels */}
      {tabIndex === 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Revenue (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {salesData.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{s.date}</TableCell>
                  <TableCell>₹{s.revenue}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {tabIndex === 1 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Units Sold</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topProducts.map((p, i) => (
                <TableRow key={i}>
                  <TableCell>{p.product}</TableCell>
                  <TableCell>{p.sold}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {tabIndex === 2 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Seller</TableCell>
                <TableCell>Sales</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topSellers.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{s.seller}</TableCell>
                  <TableCell>{s.sales}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {tabIndex === 3 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Buyer</TableCell>
                <TableCell>Product</TableCell>
                <TableCell>Amount (₹)</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {refunds.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.buyer}</TableCell>
                  <TableCell>{r.product}</TableCell>
                  <TableCell>₹{r.amount}</TableCell>
                  <TableCell>{r.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {tabIndex === 4 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Avg Rating</TableCell>
                <TableCell>Negative Feedback</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {feedback.map((f, i) => (
                <TableRow key={i}>
                  <TableCell>{f.product}</TableCell>
                  <TableCell>{f.rating}</TableCell>
                  <TableCell>{f.negative}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default Reportsadmin;
