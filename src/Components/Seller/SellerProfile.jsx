import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";

function SellerProfile() {
  const navigate = useNavigate();

  
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    storeName: "",
    storeAddress: "",
    profilePicture: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = () => setIsEditing(true);

  const handleSave = () => {
    console.log("Updated Profile:", profileData);
    setIsEditing(false);
  };

  const handleCancel = () => setIsEditing(false);

  const handleLogout = () => {
    console.log("Logged out");
    navigate("/login");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Avatar
            src={profileData.profilePicture}
            alt="Profile"
            sx={{ width: 100, height: 100 }}
          />
          <Typography variant="h5">Seller Profile</Typography>

          <TextField
            label="Name"
            name="name"
            value={profileData.name}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Email"
            name="email"
            value={profileData.email}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Phone"
            name="phone"
            value={profileData.phone}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Store Name"
            name="storeName"
            value={profileData.storeName}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Store Address"
            name="storeAddress"
            value={profileData.storeAddress}
            onChange={handleChange}
            fullWidth
           
          />
          <TextField
            label="Profile Picture URL"
            name="profilePicture"
            value={profileData.profilePicture}
            onChange={handleChange}
            fullWidth
            
          />

          {!isEditing ? (
            <Button variant="contained" onClick={handleEdit} sx={{ mt: 2 }}>
              Edit Profile
            </Button>
          ) : (
            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
              <Button variant="contained" onClick={handleSave}>
                Save Changes
              </Button>
              <Button variant="outlined" color="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            </Box>
          )}
        </Box>
      </Paper>
    </Container>
  );
}

export default SellerProfile;


