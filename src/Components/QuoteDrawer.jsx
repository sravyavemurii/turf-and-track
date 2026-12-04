
import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import QuoteForm from './Quote'

function QuoteDrawer({ open, onClose }) {
  return (
 <Drawer
  anchor="right"
  open={open}
  onClose={onClose}
  sx={{
    "& .MuiDrawer-paper": {
      width: { xs: "90vw", sm: "50vw", md: "50vw" },
      maxWidth: "650px",
      boxSizing: "border-box",
      p: 3,
      backgroundColor: "#ffffff"
    }
  }}
>
      <Box>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
        <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    mb: 2
  }}
>
  <Typography variant="h5" fontWeight="bold"sx={{color:'green'}}>
    Request a Quote
  </Typography>

  <IconButton onClick={onClose}sx={{color:'maroon'}}>
    <CloseIcon />
  </IconButton>
</Box>
        </Box>

        <Typography color="text.secondary" mb={3}>
          Tell us about your sports infrastructure project.
        </Typography>

        <QuoteForm />
      </Box>
    </Drawer>
  );
}

export default QuoteDrawer;
