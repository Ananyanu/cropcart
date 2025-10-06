import React from "react";
import { Link, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Avatar from "@mui/material/Avatar";
import logo from "../../assets/logocropcart4.png";

const pages = [
  { name: "Home", path: "/admin/home" },
  { name: "Manage Users", path: "/admin/users" },
  { name: "Manage Products", path: "/admin/products" },
  { name: "Orders Overview", path: "/admin/orders" },
  { name: "Ratings & Feedback", path: "/admin/feedback" },
  { name: "Payments", path: "/admin/payments" },
  { name: "Reports", path: "/admin/reports" },
];

export default function NavbarAdmin() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [anchorElProfile, setAnchorElProfile] = React.useState(null);
  const navigate = useNavigate();

  const toggleDrawer = (open) => () => setDrawerOpen(open);

  const handleProfileClick = (event) => setAnchorElProfile(event.currentTarget);
  const handleProfileClose = () => setAnchorElProfile(null);

  const handleLogout = () => {
    console.log("Logged out");
    // later you’ll clear token here
    navigate("/login");
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "#D96C45" }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ display: "flex", justifyContent: "space-between" }}>
            
            {/* Left Section: Logo + Menu */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                component={Link}
                to="/admin/home"
                sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
              >
                <Box component="img" src={logo} alt="CropCart Logo" sx={{ height: 50, mr: 1 }} />
              </Box>
              <IconButton color="inherit" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Right Section: Profile Avatar */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton onClick={handleProfileClick} sx={{ p: 0 }}>
                <Avatar alt="Admin">A</Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorElProfile}
                open={Boolean(anchorElProfile)}
                onClose={handleProfileClose}
              >
                <MenuItem component={Link} to="/admin/profile" onClick={handleProfileClose}>
                  Profile
                </MenuItem>
                <MenuItem onClick={() => { handleProfileClose(); handleLogout(); }}>
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {pages.map((page) => (
              <ListItem key={page.name} disablePadding>
                <ListItemButton component={Link} to={page.path}>
                  <ListItemText primary={page.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
