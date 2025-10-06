import React from 'react';
import { Box, Typography, Grid, Paper } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import BarChartIcon from "@mui/icons-material/BarChart";

const Adminhom = () => {
  return (
    <Box sx={{ flexGrow: 1, p: 3, textAlign: 'center' }}>
     
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#4a2c2a" }}
      >
        Welcome, Admin 👋
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Here’s an overview of CropCart performance.
      </Typography>

     
      <Grid
        container
        spacing={4}
        justifyContent="center"
        sx={{ mt: 4 }}
      >
        {/* Users */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={6}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 3,
              bgcolor: "#f4f9f9",
            }}
          >
            <PeopleIcon sx={{ fontSize: 60, color: "#D96C45" }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Users
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              124
            </Typography>
          </Paper>
        </Grid>

        {/* Products */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={6}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 3,
              bgcolor: "#f4f9f9",
            }}
          >
            <InventoryIcon sx={{ fontSize: 60, color: "#D96C45" }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Products
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              86
            </Typography>
          </Paper>
        </Grid>

        {/* Orders */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={6}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 3,
              bgcolor: "#f4f9f9",
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: 60, color: "#D96C45" }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Orders
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              52
            </Typography>
          </Paper>
        </Grid>

        {/* Reports */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={6}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 3,
              bgcolor: "#f4f9f9",
            }}
          >
            <BarChartIcon sx={{ fontSize: 60, color: "#D96C45" }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Reports
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              7
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Adminhom;
