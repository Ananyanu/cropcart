import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";

const Footer = () => {
  return (
    <Box
      sx={{
        
        color: "black",
        py: 3,
        mt: 4,
        textAlign: "center",
      }}
    >
      <Typography variant="h6" gutterBottom>
        Follow Us
      </Typography>
      <IconButton href="https://www.instagram.com" target="_blank" sx={{ color: "black" }}>
        <InstagramIcon />
      </IconButton>
      <IconButton href="https://www.twitter.com" target="_blank" sx={{ color: "blac" }}>
        <TwitterIcon />
      </IconButton>
      <IconButton href="mailto:support@cropcart.com" sx={{ color: "black" }}>
        <EmailIcon />
      </IconButton>

      <Typography variant="body2" sx={{ mt: 2 }}>
        &copy; {new Date().getFullYear()} CropCart. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
