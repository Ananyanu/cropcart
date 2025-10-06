import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import { styled, alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import logo from "../../assets/logocropcart4.png";


const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": { backgroundColor: alpha(theme.palette.common.white, 0.25) },
  marginLeft: theme.spacing(3),
  marginRight: theme.spacing(3),
  width: "100%",
  [theme.breakpoints.up("sm")]: { width: "50%" },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "100%",
  },
}));


const pages = [
  { name: "Home", path: "/seller/home" },
  { name: "View Products", path: "/seller/products" },
  { name: "Orders", path: "/seller/orders" },
  { name: "Payment Details", path: "/seller/payments" },
  { name: "Return & Refund", path: "/seller/returns" },
  { name: "Reports", path: "/seller/reports" },
  { name: "Ratings & Feedback", path: "/seller/feedback" },
];

export default function Navbarseller() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileEl, setProfileEl] = useState(null);
  const navigate = useNavigate();

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleProfileClick = (event) => setProfileEl(event.currentTarget);
  const handleProfileClose = () => setProfileEl(null);
  const handleLogout = () => navigate("/login");
  const handleNotificationsClick = () => navigate("/seller/notifications");

  return (
    <AppBar position="static" sx={{ backgroundColor: "#D96C45" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            component="img"
            src={logo}
            alt="CropCart Logo"
            sx={{ height: 50, cursor: "pointer" }}
            onClick={() => navigate("/seller/home")}
          />
          <Button
            color="inherit"
            startIcon={<MenuIcon />}
            onClick={handleMenuOpen}
          >
            Menu
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            {pages.map((page) => (
              <MenuItem
                key={page.name}
                onClick={() => {
                  navigate(page.path);
                  handleMenuClose();
                }}
              >
                {page.name}
              </MenuItem>
            ))}
          </Menu>
        </Box>

       
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase placeholder="Search…" inputProps={{ "aria-label": "search" }} />
        </Search>

        
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          
          <IconButton color="inherit" onClick={handleNotificationsClick}>
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          
          <IconButton onClick={handleProfileClick} sx={{ p: 0 }}>
            <Avatar alt="Seller" />
          </IconButton>
          <Menu
            anchorEl={profileEl}
            open={Boolean(profileEl)}
            onClose={handleProfileClose}
          >
            <MenuItem
              onClick={() => {
                navigate("/seller/profile");
                handleProfileClose();
              }}
            >
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleProfileClose();
                handleLogout();
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>

      </Toolbar>
    </AppBar>
  );
}
