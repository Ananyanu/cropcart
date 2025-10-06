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
  Rating,
} from "@mui/material";


const feedbacks = [
  { id: 1, customer: "Alice Johnson", product: "Organic Apples", rating: 4, feedback: "Very fresh and tasty!" },
  { id: 2, customer: "Bob Smith", product: "Fresh Carrots", rating: 5, feedback: "Excellent quality and delivery!" },
  { id: 3, customer: "Charlie Brown", product: "Almond Milk", rating: 3, feedback: "Good, but packaging was damaged." },
];

const Feedbackad = () => {
  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
      <Typography variant="h4" sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}>
        Feedback & Ratings
      </Typography>

      <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: "0 auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Feedback</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {feedbacks.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.customer}</TableCell>
                <TableCell>{item.product}</TableCell>
                <TableCell>
                  <Rating name="read-only" value={item.rating} readOnly />
                </TableCell>
                <TableCell>{item.feedback}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Feedbackad;
