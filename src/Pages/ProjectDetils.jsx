
import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button
} from "@mui/material";

import { projects } from '../Data/ProjectData'

function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4">
          Project Not Found
        </Typography>
        <Button component={Link} to="/projects">
          Back to Projects
        </Button>
      </Container>
    );
  }

  return (
    <Box className="project-details-page">

      <Box
        className="project-details-hero"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url(${project.image})` }}
      >
        <Container>
          <Typography variant="overline">
            {project.category}
          </Typography>

          <Typography variant="h2" fontWeight="bold">
            {project.title}
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }}>
            {project.description}
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 7 }}>

        <Typography variant="h4" fontWeight="bold" mb={1}>
          Explore Our Facilities
        </Typography>

        <Typography color="text.secondary" mb={4}>
          Discover the different facility options and designs
          available for this project.
        </Typography>

        <Grid container spacing={3}>
          {project.facilities.map((facility, index) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={index}
            >
              <Card className="project-detail-card">
                <CardMedia
                  component="img"
                  height="250"
                  image={facility.image}
                  alt={facility.title}
                />

                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {facility.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center" sx={{ mt: 6 }}>
          <Typography variant="h4" fontWeight="bold">
            Planning a Similar Facility?
          </Typography>

          <Typography sx={{ my: 2 }}>
            Contact Rohi/TURF AND TRACK to discuss your project.
          </Typography>

          <Button
            variant="contained"
            color="error"
            component="a"
            href="https://wa.me/919989979961"
            target="_blank"
            rel="noopener noreferrer"
          >
            Request a Quote
          </Button>

          <Box sx={{ mt: 3 }}>
            <Button component={Link} to="/projects">
              ← Back to All Projects
            </Button>
          </Box>
        </Box>

      </Container>
    </Box>
  );
}

export default ProjectDetails;
