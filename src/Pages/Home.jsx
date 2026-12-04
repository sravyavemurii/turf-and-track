
import React, { useState } from "react";
import {
  Typography,
  Button,
  Container,
  Box
} from "@mui/material";

import QuoteDrawer from "../Components/QuoteDrawer";
import { Link } from "react-router-dom";

function Homepage() {

  const [quoteOpen, setQuoteOpen] = useState(false);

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
              variant="contained"
              onClick={() => setQuoteOpen(true)}
            >
              Request a Quote
            </Button>

          </Box>

        </Box>

      </Container>

      <QuoteDrawer
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />

    </Box>
  );
}

export default Homepage;
