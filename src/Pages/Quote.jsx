
import React from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

function Quote() {
  return (
    <Box className="quote-page">
      <Container maxWidth="md">
        <Box className="quote-content">
          <Typography variant="h3" fontWeight="bold">
            Request a Quote
          </Typography>

          <Typography variant="body1">
            Tell us about your sports infrastructure project.
            Our team will get in touch with you.
          </Typography>

          <Box component="form" className="quote-form">
            <TextField label="Full Name" fullWidth required />
            <TextField label="Phone Number" fullWidth required />
            <TextField label="Email Address" fullWidth />
            <TextField label="Project Location" fullWidth required />

            <TextField
              select
              label="Select Facility"
              fullWidth
              required
              defaultValue=""
            >
              <MenuItem value="Football Turf">Football Turf</MenuItem>
              <MenuItem value="Cricket Ground">Cricket Ground</MenuItem>
              <MenuItem value="Athletic Track">Athletic Track</MenuItem>
              <MenuItem value="Basketball Court">Basketball Court</MenuItem>
              <MenuItem value="Multi Sports Facility">
                Multi Sports Facility
              </MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>

            <TextField
              label="Project Description"
              multiline
              rows={4}
              fullWidth
            />

            <Button
              variant="contained"
              component="label"
              fullWidth
            >
              Upload Project Images / Documents
              <input type="file" hidden multiple />
            </Button>

            <Button
              type="submit"
              variant="contained"
              color="error"
              fullWidth
              size="large"
            >
              Submit Enquiry
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Quote;
