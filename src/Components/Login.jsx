import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4500/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
       
        localStorage.setItem("token", data.token);

       
        const role = data.user.role;
        if (role === "admin") {
          navigate("/admin/home");
        } else if (role === "seller") {
          navigate("/seller/home");
        } else if (role === "buyer") {
          navigate("/buyer/home");
        } else {
          navigate("/"); 
        }
      } else {
        alert(data.message || "Login failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Server error, try again later.");
    }
  };

  return (
    <div
      style={{
        backgroundColor:"#F5F5DC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            padding: "30px",
            backgroundColor: "rgba(255,255,255,0.9)",
            borderRadius: "15px",
          }}
        >
          <Typography variant="h4" align="center" gutterBottom>
            Login Page
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              id="email"
              label="Email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              id="password"
              type="password"
              label="Password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{ backgroundColor: "#D96C45", mt: 2 }}
            >
              Login
            </Button>
          </Box>

          <Typography align="center" sx={{ mt: 2 }}>
            Don't have an account? <a href="/signup">Signup</a>
          </Typography>
        </Paper>
      </Container>
    </div>
  );
};

export default Login;

