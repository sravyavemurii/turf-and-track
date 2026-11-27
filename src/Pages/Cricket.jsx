
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent
} from "@mui/material";

const cricketFacilities = [
  {
    title: "Professional Cricket Ground",
    description: "Complete cricket ground with playing pitch and boundary area.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900"
  },
  {
    title: "Cricket Practice Nets",
    description: "Practice nets for batting, bowling and training sessions.",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=900"
  },
  {
    title: "Box Cricket Arena",
    description: "Compact cricket turf with nets and lighting for box cricket.",
    image: "https://images.unsplash.com/photo-1593766827228-8737b5cd3a8b?w=900"
  },
  {
    title: "Indoor Cricket Facility",
    description: "Indoor cricket training and recreational playing spaces.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900"
  }
];

function Cricket() {
  return (
    <Box className="cricket-page">

      <Box className="cricket-hero">
        <Container>
          <Typography variant="h2" fontWeight="bold">
            CRICKET GROUND DEVELOPMENT
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }}>
            Building quality cricket grounds, practice nets
            and modern cricket facilities.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 7 }}>
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Our Cricket Infrastructure
        </Typography>

        <Typography mb={4}>
          Explore cricket facility concepts designed for
          training, recreation and professional play.
        </Typography>

        <Grid container spacing={4}>
          {cricketFacilities.map((facility, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={index}>
              <Card className="cricket-card">
                <CardMedia
                  component="img"
                  height="280"
                  image={facility.image}
                  alt={facility.title}
                />

                <CardContent>
                  <Typography variant="h5" fontWeight="bold">
                    {facility.title}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {facility.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

    </Box>
  );
}

export default Cricket;
