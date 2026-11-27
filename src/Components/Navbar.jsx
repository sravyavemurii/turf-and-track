
import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
   { name: "Projects", path: "/projects" },
    { name: "Our Process", path: "/process" },
  ];

  return (
    <AppBar position="static" elevation={0} className="navbar">
      <Toolbar className="navbar-toolbar">

        <Box component={Link} to="/" className="brand-logo">
  <img
    src="/images/icon_bg.png"
    alt="TURF AND TRACK Logo"
  />
</Box>

        <Box className="nav-links">
          {menuItems.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              className="nav-link"
            >
              {item.name}
            </Button>
          ))}
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
