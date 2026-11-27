
import { Typography, Button, Container, Box } from "@mui/material";
import { Link } from "react-router-dom";

function Homepage() {
  return (
    <Box className="home-page">
      <Container maxWidth="lg">

        <Typography variant="h2" className="hero-title">
          BUILDING WORLD-CLASS
          <br />
          SPORTS INFRASTRUCTURE
        </Typography>

        <Typography variant="h6" className="hero-description">
          Designing, developing and transforming
          spaces into champions' arenas.
        </Typography>

        <Box className="hero-buttons">

          <Button
            component={Link}
            to="/services"
            variant="contained"
          >
            Explore Our Services →
          </Button>

         <Button
  component="a"
  href="https://wa.me/919989979961?text=Hi%20TURF%20AND%20TRACK%2C%20I%20am%20interested%20in%20getting%20a%20quotation%20for%20a%20sports%20infrastructure%20project."
  target="_blank"
  rel="noopener noreferrer"
  variant="outlined"
>
  Request a Quote
</Button>

        </Box>

      </Container>
    </Box>
  );
}

export default Homepage;
