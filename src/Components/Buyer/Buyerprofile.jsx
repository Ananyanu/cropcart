import React, { useState, useEffect } from "react";
import { Container, Paper, Box, Avatar, Typography, TextField, Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BuyerProfile() {
  const [profileData, setProfileData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    profilePicture: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token"); // JWT stored after login
  const userId = JSON.parse(localStorage.getItem("user"))?._id;

  useEffect(() => {
    if (!token || !userId) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:4500/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProfileData({
          fullName: res.data.user.name || "",
          phone: res.data.user.phone || "",
          email: res.data.user.email || "",
          address: res.data.user.address || "",
          pincode: res.data.user.pincode || "",
          city: res.data.user.city || "",
          state: res.data.user.state || "",
          profilePicture: res.data.user.profilePicture || "",
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, [token, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleEdit = () => setIsEditing(true);

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `http://localhost:4500/api/users/profile/${userId}`,
        {
          name: profileData.fullName,
          phone: profileData.phone,
          address: profileData.address,
          city: profileData.city,
          state: profileData.state,
          pincode: profileData.pincode,
          profilePicture: profileData.profilePicture,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProfileData({
        fullName: res.data.user.name,
        phone: res.data.user.phone,
        email: res.data.user.email,
        address: res.data.user.address,
        pincode: res.data.user.pincode,
        city: res.data.user.city,
        state: res.data.user.state,
        profilePicture: res.data.user.profilePicture,
      });

      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  const handleCancel = () => setIsEditing(false);

  const handleChangePassword = () => {
    navigate("/buyer/reset-password");
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    try {
      await axios.delete(`http://localhost:4500/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/signup");
    } catch (err) {
      console.error("Error deleting account:", err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Avatar src={profileData.profilePicture} alt="Profile" sx={{ width: 100, height: 100 }} />
          <Typography variant="h5">Your Profile</Typography>

          <TextField
            label="Full Name"
            name="fullName"
            value={profileData.fullName}
            onChange={handleChange}
            fullWidth
          
          />
          <TextField
            label="Phone Number"
            name="phone"
            value={profileData.phone}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Email ID"
            name="email"
            value={profileData.email}
            fullWidth
            
          />
          <TextField
            label="Address"
            name="address"
            value={profileData.address}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="Pincode"
            name="pincode"
            value={profileData.pincode}
            onChange={handleChange}
            fullWidth
         
          />
          <TextField
            label="City"
            name="city"
            value={profileData.city}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField
            label="State"
            name="state"
            value={profileData.state}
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

          <Box sx={{ mt: 4, width: "100%" }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Settings
            </Typography>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              sx={{ mb: 2 }}
              onClick={handleChangePassword}
            >
              Change Password
            </Button>
            <Button
              variant="outlined"
              color="error"
              fullWidth
              onClick={handleDeleteAccount}
            >
              Delete Account
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default BuyerProfile;
