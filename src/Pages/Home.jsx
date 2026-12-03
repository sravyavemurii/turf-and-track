
import React from "react";
import {
  Typography,
  Button,
  Container,
  Box
} from "@mui/material";

import { Link } from "react-router-dom";

function Homepage() {
  return (
    <Box className="home-page">

      <Container maxWidth="xl" className="home-container">

        <Box className="hero-content">

          <Typography
            variant="h2"
            className="hero-title"
            component="h1"
          >
            BUILDING WORLD-CLASS
            <br className="desktop-break" />
            {" "}SPORTS INFRASTRUCTURE
          </Typography>

          <Typography
            variant="h6"
            className="hero-description"
          >
            Designing, developing and transforming
            spaces into champions' arenas.
          </Typography>

          <Box className="hero-buttons">

            <Button
              component={Link}
              to="/services"
              variant="contained"
              className="explore-button"
            >
              Explore Our Services →
            </Button>

            <Button
              component="a"
              href="https://wa.me/919989979961?text=Hi%20TURF%20AND%20TRACK%2C%20I%20am%20interested%20in%20getting%20a%20quotation%20for%20a%20sports%20infrastructure%20project."
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              className="quote-button"
            >
              Request a Quote
            </Button>

          </Box>

        </Box>

      </Container>

    </Box>
  );
}

export default Homepage;
