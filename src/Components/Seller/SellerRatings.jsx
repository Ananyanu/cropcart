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
import StarIcon from "@mui/icons-material/Star";


const summary = [
  { title: "Average Rating", value: "4.5/5" },
  { title: "Total Reviews", value: 25 },
  { title: "5-Star Reviews", value: 15 },
  { title: "4-Star Reviews", value: 7 },
];


const feedbacks = [
  {
    id: "FB001",
    customer: "Rahul Sharma",
    product: "Cashew Nuts",
    rating: 5,
    feedback: "Great quality cashews!",
    date: "2025-09-20",
  },
  {
    id: "FB002",
    customer: "Priya Verma",
    product: "Black Pepper",
    rating: 4,
    feedback: "Good product, but packaging could be better.",
    date: "2025-09-22",
  },
  {
    id: "FB003",
    customer: "Amit Kumar",
    product: "Coconut",
    rating: 3,
    feedback: "Average quality.",
    date: "2025-09-25",
  },
];

const automaticReply = "Thank you for your feedback! For further assistance, contact support@example.com.";

const SellerRatings = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom textAlign={"center"}>
        <b>Ratings & Feedback</b>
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
              <TableCell sx={{ color: "#fff" }}>Feedback ID</TableCell>
              <TableCell sx={{ color: "#fff" }}>Customer</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Rating</TableCell>
              <TableCell sx={{ color: "#fff" }}>Feedback</TableCell>
              <TableCell sx={{ color: "#fff" }}>Date</TableCell>
              <TableCell sx={{ color: "#fff" }}>Reply</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {feedbacks.map((fb) => (
              <TableRow key={fb.id}>
                <TableCell>{fb.id}</TableCell>
                <TableCell>{fb.customer}</TableCell>
                <TableCell>{fb.product}</TableCell>
                <TableCell>
                  {[...Array(fb.rating)].map((_, i) => (
                    <StarIcon key={i} sx={{ color: "#FFD700", fontSize: 18 }} />
                  ))}
                </TableCell>
                <TableCell>{fb.feedback}</TableCell>
                <TableCell>{fb.date}</TableCell>
                <TableCell>{automaticReply}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default SellerRatings;

