import React, { useState } from "react";
import { Container, Paper, Box, TextField, Button, Typography, Alert } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); 
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      const response = await axios.post("http://localhost:4500/api/users/password-reset/request", { email });
      if (response.data.success) {
        setStep(2);
        setMessage({ type: "success", text: "OTP sent to your registered email" });
      } else {
        setMessage({ type: "error", text: response.data.message });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to send OTP" });
    }
  };

  const handleResetPassword = async () => {
    try {
      const response = await axios.post("http://localhost:4500/api/users/password-reset/verify", {
        email,
        otp,
        newPassword,
      });
      if (response.data.success) {
        setMessage({ type: "success", text: "Password reset successful!" });
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage({ type: "error", text: response.data.message });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to reset password" });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Typography variant="h5" textAlign="center">Reset Password</Typography>

          {message && <Alert severity={message.type}>{message.text}</Alert>}

          {step === 1 && (
            <>
              <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
              <Button variant="contained" onClick={handleSendOtp}>Send OTP</Button>
            </>
          )}

          {step === 2 && (
            <>
              <TextField label="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} fullWidth />
              <TextField label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} fullWidth />
              <Button variant="contained" onClick={handleResetPassword}>Reset Password</Button>
            </>
          )}
        </Box>
      </Paper>
    </Container>
  );
}

export default ResetPassword;
