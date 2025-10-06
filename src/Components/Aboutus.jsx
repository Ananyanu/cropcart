import React from 'react';
import { Container, Typography, Box, IconButton } from "@mui/material";
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';

const Aboutus = () => {
  return (
    <Box
      sx={{
        
        backgroundColor:"#F5F5DC",
        py: 8,
      }}
    >
      <Container maxWidth="lg">
       
        <Box textAlign="center" mb={8}>
          <Typography
            variant="h3"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#4a2c2a" }}
          >
            About Us - CropCart
          </Typography>
          <Typography variant="h6" color="#4a2c2a">
            <i>
              Welcome to CropCart, your trusted online marketplace connecting farmers directly with consumers. Our mission is to promote fresh, sustainable, and affordable farm produce while empowering farmers with a fair and transparent platform to sell their products. We are not just an e-commerce site – we are a community where farmers grow, sellers prosper, and buyers enjoy fresh, healthy products.
              With <strong>CropCart</strong>, shop smart, eat healthy.
            </i>
          </Typography>
        </Box>

        
        <Box textAlign="center" mt={6}>
          <Typography variant="h5" sx={{ mb: 2, color: "#4a2c2a" }}>
           <i><b><h5>Follow Us On</h5></b></i> 
          </Typography>
          <IconButton href="https://www.instagram.com" target="_blank" sx={{ color: "#C13584" }}>
            <InstagramIcon fontSize="large" />
          </IconButton>
          <IconButton href="https://www.twitter.com" target="_blank" sx={{ color: "#1DA1F2" }}>
            <TwitterIcon fontSize="large" />
          </IconButton>
          <IconButton href="mailto:support@cropcart.com" sx={{ color: "#D44638" }}>
            <EmailIcon fontSize="large" />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default Aboutus;
