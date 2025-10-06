


import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

const initialUsers = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Buyer" },
  { id: 2, name: "Syam", email: "syam@example.com", role: "Seller" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Buyer" },
];

const initialSellers = [
  { id: 201, name: "GreenFarms", email: "greenfarms@example.com", status: "Pending" },
  { id: 202, name: "VeggieWorld", email: "veggieworld@example.com", status: "Verified" },
  { id: 203, name: "Agroshopsy", email: "agro@example.com", status: "Rejected" },
];

const Manageuser = () => {
  const [users, setUsers] = useState(initialUsers);
  const [sellers, setSellers] = useState(initialSellers);

  
  const handleEditUser = (id) => {
    alert(`Edit user with ID: ${id}`);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

 
  const handleVerifySeller = (id) => {
    setSellers(sellers.map(s => s.id === id ? { ...s, status: "Verified" } : s));
  };

  const handleRejectSeller = (id) => {
    setSellers(sellers.map(s => s.id === id ? { ...s, status: "Rejected" } : s));
  };

  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
    
      <Typography variant="h4" sx={{ textAlign: "center", mb: 3, fontWeight: "bold" }}>
        Manage Users
      </Typography>

      <TableContainer component={Paper} sx={{ mb: 5 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => handleEditUser(user.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      
      <Typography variant="h4" sx={{ textAlign: "center", mb: 3, fontWeight: "bold" }}>
        Seller Verification
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Seller ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sellers.map((seller) => (
              <TableRow key={seller.id}>
                <TableCell>{seller.id}</TableCell>
                <TableCell>{seller.name}</TableCell>
                <TableCell>{seller.email}</TableCell>
                <TableCell>{seller.status}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => handleVerifySeller(seller.id)}
                    disabled={seller.status === "Verified"}
                  >
                    Verify
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleRejectSeller(seller.id)}
                    disabled={seller.status === "Rejected"}
                  >
                    Reject
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Manageuser;
