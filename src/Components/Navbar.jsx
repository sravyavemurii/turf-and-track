
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    // { name: "Infrastructure Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Our Process", path: "/process" }
  ];

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" elevation={0} className="navbar">
      <Toolbar className="navbar-toolbar">

        {/* LOGO */}
        <Box component={Link} to="/" className="brand-logo">
          <img
            src="/images/icon_bg.png"
            alt="TURF AND TRACK Logo"
          />
        </Box>

        {/* DESKTOP NAVIGATION */}
        <Box className="nav-links">
          {menuItems.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              className={`nav-link ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              {item.name}
            </Button>
          ))}
        </Box>

        {/* MOBILE MENU BUTTON */}
        <IconButton
          className="menu-button"
          onClick={handleMenuOpen}
          aria-label="Open navigation menu"
          aria-controls={anchorEl ? "mobile-navigation" : undefined}
          aria-haspopup="true"
          aria-expanded={Boolean(anchorEl)}
        >
          <MenuIcon />
        </IconButton>

        {/* MOBILE DROPDOWN MENU */}
        <Menu
          id="mobile-navigation"
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          className="mobile-menu"
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right"
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right"
          }}
        >
          {menuItems.map((item) => (
            <MenuItem
              key={item.path}
              component={Link}
              to={item.path}
              onClick={handleMenuClose}
              selected={location.pathname === item.path}
            >
              {item.name}
            </MenuItem>
          ))}
        </Menu>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
