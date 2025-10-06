import React, { useState, useRef } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import ReCAPTCHA from "react-google-recaptcha";

const Signup = () => {
  const navigate = useNavigate();
  const recaptchaRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dob: "",
    contact: "",
    email: "",
    address: "",
    password: "",
    role: "",
    captchaChecked: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.gender) tempErrors.gender = "Gender is required";
    if (!formData.dob) tempErrors.dob = "Date of birth is required";
    if (!formData.contact || formData.contact.length < 10)
      tempErrors.contact = "Valid contact is required";
    if (!formData.email.includes("@")) tempErrors.email = "Valid email is required";
    if (!formData.address) tempErrors.address = "Address is required";
    if (!formData.password || formData.password.length < 4)
      tempErrors.password = "Password must be at least 4 characters";
    if (!formData.role) tempErrors.role = "Role is required";
    if (!formData.captchaChecked) tempErrors.captchaChecked = "Please complete captcha";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      
      const captchaToken = recaptchaRef.current.getValue();
      if (!captchaToken) {
        alert("Please complete captcha");
        return;
      }

      
      const res = await fetch("http://localhost:4500/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captchaToken }), 
      });

      const data = await res.json();
      if (res.ok) {
        navigate("/login");
      } else {
        alert(data.message || "Signup failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Server error, try again later.");
    }
  };

  const handleGoogleSignup = async (credentialResponse) => {
    try {
      const res = await fetch("http://localhost:4500/api/users/google-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate("/login");
      } else {
        alert(data.message || "Google signup failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Google signup error, try again later.");
    }
  };

  const handleCaptchaChange = (value) => {
    setFormData({ ...formData, captchaChecked: !!value });
  };

  return (
    <GoogleOAuthProvider clientId="401520525865-kqv20r1qdhf119q88vr2rnbceg6c22bs.apps.googleusercontent.com">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          
          p: 2,
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={6}
            sx={{ p: 4, borderRadius: "15px", backgroundColor: "rgba(255,255,255,0.95)" }}
          >
            <Typography variant="h4" align="center" gutterBottom>
              Signup Page
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
              />
              <FormControl fullWidth error={!!errors.gender}>
                <InputLabel>Gender</InputLabel>
                <Select name="gender" value={formData.gender} onChange={handleChange}>
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
                {errors.gender && (
                  <Typography variant="caption" color="error">
                    {errors.gender}
                  </Typography>
                )}
              </FormControl>

              <TextField
                label="Date of Birth"
                type="date"
                name="dob"
                InputLabelProps={{ shrink: true }}
                value={formData.dob}
                onChange={handleChange}
                error={!!errors.dob}
                helperText={errors.dob}
              />
              <TextField
                label="Contact No"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                error={!!errors.contact}
                helperText={errors.contact}
              />

              <TextField
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
              />
              <TextField
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                error={!!errors.address}
                helperText={errors.address}
              />

              <TextField
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
              />
              <FormControl fullWidth error={!!errors.role}>
                <InputLabel>Role</InputLabel>
                <Select name="role" value={formData.role} onChange={handleChange}>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="seller">Seller</MenuItem>
                  <MenuItem value="buyer">Buyer / Customer</MenuItem>
                </Select>
                {errors.role && (
                  <Typography variant="caption" color="error">
                    {errors.role}
                  </Typography>
                )}
              </FormControl>

              <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
                <ReCAPTCHA
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // ✅ Google's public test key
                  ref={recaptchaRef}
                  onChange={handleCaptchaChange}
                />
                {errors.captchaChecked && (
                  <Typography variant="caption" color="error">
                    {errors.captchaChecked}
                  </Typography>
                )}
              </Box>

              <Box sx={{ gridColumn: "1 / -1", mt: 2 }}>
                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#D96C45" }}
                  type="submit"
                  fullWidth
                >
                  Sign Up
                </Button>
              </Box>
            </Box>

            <Typography align="center" sx={{ mt: 2 }}>
              Already have an account? <a href="/login">Login</a>
            </Typography>

            <Box sx={{ mt: 3, textAlign: "center" }}>
              <GoogleLogin
                text="signup_with"
                onSuccess={handleGoogleSignup}
                onError={() => alert("Google signup failed")}
              />
            </Box>
          </Paper>
        </Container>
      </Box>
    </GoogleOAuthProvider>
  );
};

export default Signup;
