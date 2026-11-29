
import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Box
} from "@mui/material";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Running Tracks",
    category: "running-track",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
    description: "Professional running tracks and athletic track facilities."
  },
  {
    title: "Cricket & Football Grounds",
    category: "cricket-football",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900",
    description: "Cricket grounds and football grounds for all levels."
  },
  {
    title: "Indoor Badminton & Squash",
    category: "indoor-badminton-squash",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900",
    description: "Indoor badminton and squash court facilities."
  },
  {
    title: "Pickleball & Paddle Courts",
    category: "pickleball-paddle",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=900",
    description: "Modern pickleball and paddle court facilities."
  },
  {
    title: "Box Cricket & Futsal Courts",
    category: "box-cricket-futsal",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
    description: "Box cricket arenas and futsal football courts."
  },
  {
    title: "Basketball & Tennis Courts",
    category: "basketball-tennis",
    image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=900",
    description: "Outdoor and professional basketball and tennis courts."
  },
  {
    title: "Badminton Courts",
    category: "badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900",
    description: "Indoor and outdoor badminton court development."
  },
  {
    title: "Outdoor Children's Play Areas",
    category: "children-play",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=900",
    description: "Outdoor children's playgrounds and play equipment."
  }
];

function Projects() {
  return (
    <Box className="projects-page">
      <Container maxWidth="lg">
        <Typography variant="h3" className="projects-heading">
          OUR PROJECTS
        </Typography>

        <Typography className="projects-description">
          Explore our sports infrastructure and recreational facility solutions.
        </Typography>

        <Grid container spacing={4}>
          {projects.map((project) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.category}>
              <Card
                component={Link}
                to={`/projects/${project.category}`}
                className="project-card"
                sx={{
                  textDecoration: "none",
                  color: "inherit",
                  height: "100%"
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={project.image}
                  alt={project.title}
                />

                <CardContent>
                  <Typography variant="h5" fontWeight="bold">
                    {project.title}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {project.description}
                  </Typography>

                  <Typography
                    sx={{ mt: 2, color: "#168044", fontWeight: "bold" }}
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
