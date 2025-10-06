import React, { useState } from "react";
import { AppBar, Toolbar, IconButton, Menu, MenuItem, Box, TextField, Autocomplete } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircle from "@mui/icons-material/AccountCircle";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logocropcart4.png";


const profilePages = [
  { name: "Profile", path: "/buyer/profile" },
  { name: "Wishlist", path: "/buyer/wishlist" },
  { name: "My Orders", path: "/buyer/orders" },
  { name: "Logout", path: "/login" },
];


const productList = [
  { name: "Apple" },
  { name: "Wheat" },
  { name: "Black Pepper" },
  { name: "Carrot" },
  { name: "Cashew" },
];


const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: "white",
  "&:hover": {
    backgroundColor: "white",
  },
  marginLeft: 0,
  width: "100%",
  maxWidth: 500,
}));

function Buyernavbar() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpenProfileMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseProfileMenu = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = (page) => {
    if (page.name === "Logout") {
      console.log("Logged out");
      navigate(page.path);
    } else {
      navigate(page.path);
    }
    handleCloseProfileMenu();
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#D96C45", color: "white" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
       
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <img
            src={logo}
            alt="Logo"
            style={{ width: 40, height: 40, cursor: "pointer" }}
            onClick={() => navigate("/buyer/home")}
          />
          <IconButton color="inherit" onClick={() => navigate("/buyer/home")}>
            <HomeIcon />
          </IconButton>
        </Box>

      
        <Search>
          <Autocomplete
            freeSolo
            options={productList}
            getOptionLabel={(option) => option.name}
            onChange={(event, value) => {
              if (value) {
                console.log("Selected product:", value.name);
                
                navigate("/buyer/buynow"); 
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Search products…"
                InputProps={{
                  ...params.InputProps,
                  startAdornment: <SearchIcon sx={{ mr: 1 }} />,
                }}
                variant="standard"
              />
            )}
          />
        </Search>

       
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          
          <IconButton color="inherit" onClick={handleOpenProfileMenu}>
            <AccountCircle fontSize="large" />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseProfileMenu}>
            {profilePages.map((page) => (
              <MenuItem key={page.name} onClick={() => handleProfileClick(page)}>
                {page.name}
              </MenuItem>
            ))}
          </Menu>

          
          <IconButton color="inherit" onClick={() => navigate("/buyer/cart")}>
            <ShoppingCartIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Buyernavbar;
