

import React from "react";
import { Container, Typography, Box, TextField, Button, Paper } from "@mui/material";

const Contactus = () => {
  return (
    <Box
      sx={{
        
        display: "flex",
        alignItems: "center",
        backgroundColor:"#F5F5DC"
      }}
    >
      <Container maxWidth="sm">
       
        <Box textAlign="center" mb={2}> 
          <Typography
            variant="h3"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#4a2c2a" }}
          >
            Contact Us!
          </Typography>
          <Typography variant="h6" color="#4a2c2a">
            <i>
              We're here to help and answer any questions.
            </i>
          </Typography>
        </Box>

     
        <Paper elevation={4} sx={{ p: 4, borderRadius: 2,  }}>
          <Box>
            <TextField fullWidth label="Name" margin="normal" />
            <TextField fullWidth label="Email" type="email" margin="normal" />
            <TextField
              fullWidth
              label="Message"
              margin="normal"
              multiline
              rows={4}
            />
            <Button
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                background: "#D96C45",
                "&:hover": { background: "#D96C45" },
              }}
            >
              Send Message
            </Button>

          
            <Typography variant="body1" color="#4a2c2a" align="center" sx={{ mt: 3 }}>
              Email: <strong>support@cropcart.com</strong>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Contactus;
