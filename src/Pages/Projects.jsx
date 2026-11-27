
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip
} from "@mui/material";

import { Link } from "react-router-dom";
import { projects } from '../Data/ProjectData'

function Projects() {
  return (
    <Box className="projects-page">

      <Box className="projects-hero">
        <Container maxWidth="lg">
          <Typography variant="h2" className="projects-hero-title">
            OUR PROJECTS
          </Typography>

          <Typography variant="h6" className="projects-hero-subtitle">
            Creating world-class sports facilities,
            playgrounds and recreation spaces.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" className="projects-container">

        <Box className="projects-heading">
          <Typography variant="overline">
            WHAT WE BUILD
          </Typography>

          <Typography variant="h3" fontWeight="bold">
            Explore Our Infrastructure
          </Typography>

          <Typography>
            From professional sports courts to kids' play areas,
            we create spaces for sports, fitness and recreation.
          </Typography>

          <Chip
            label="Illustrative facility images"
            color="success"
            variant="outlined"
            sx={{ mt: 2 }}
          />
        </Box>

        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={project.slug}
            >
              <Card
                component={Link}
                to={`/projects/${project.slug}`}
                className="project-card"
                sx={{
                  textDecoration: "none",
                  color: "inherit",
                  height: "100%"
                }}
              >
                <CardMedia
                  component="img"
                  height="230"
                  image={project.image}
                  alt={project.title}
                />

                <CardContent className="project-card-content">

                  <Chip
                    label={project.category}
                    size="small"
                    color="success"
                    sx={{ mb: 1 }}
                  />

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                  >
                    {project.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {project.description}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      color: "#e52327",
                      fontWeight: "bold"
                    }}
                  >
                    Explore More →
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

export default Projects;
