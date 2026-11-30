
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
    title: "Running Tracks & Athletics",
    category: "running-track",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
    description: "Professional running tracks, jogging tracks and athletic facilities."
  },
  {
    title: "Cricket & Football Grounds",
    category: "cricket-football",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900",
    description: "Cricket grounds, football turfs and professional sports grounds."
  },
  {
    title: "Indoor Badminton & Squash",
    category: "indoor-badminton-squash",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900",
    description: "Indoor badminton courts and professional squash facilities."
  },
  {
    title: "Pickleball & Paddle Courts",
    category: "pickleball-paddle",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=900",
    description: "Modern pickleball and paddle sports court facilities."
  },
  {
    title: "Box Cricket & Futsal Courts",
    category: "box-cricket-futsal",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
    description: "Box cricket arenas, futsal courts and mini football turfs."
  },
  {
    title: "Basketball, Tennis & Badminton",
    category: "basketball-tennis",
    image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=900",
    description: "Indoor and outdoor basketball, tennis and badminton courts."
  },
  {
    title: "Outdoor Kids Play Areas",
    category: "children-play",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=900",
    description: "Outdoor playgrounds, slides, swings and climbing structures."
  },
  {
    title: "Indoor Kids Play Areas",
    category: "indoor-kids-play",
    image: "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?w=900",
    description: "Indoor soft play, ball pits and kids activity centres."
  },
  {
    title: "Outdoor chikdren play area & play equipment",
    category: "outdoor-games",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=900",
    description: "Outdoor recreational spaces, skating and activity zones."
  },
 
];

function Projects() {
  return (
    <Box className="projects-page">

      {/* PAGE HEADER */}
      <Box className="services-hero">
        <Container maxWidth="lg">

          <Typography variant="h3" className="projects-heading">
            OUR PROJECTS
          </Typography>

          <Typography variant="h6">
            Explore our sports infrastructure and recreational
            facility solutions.
          </Typography>

        </Container>
      </Box>

      {/* PROJECT CARDS */}
      <Container maxWidth="lg" className="projects-container">

        <Grid container spacing={4}>

          {projects.map((project) => (

            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={project.category}
            >

              <Card
                component={Link}
                to={`/projects/${project.category}`}
                className="project-card"
                sx={{
                  textDecoration: "none",
                  color: "inherit",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column"
                }}
              >

                <CardMedia
                  component="img"
                  height="220"
                  image={project.image}
                  alt={project.title}
                />

                <CardContent sx={{ flexGrow: 1 }}>

                  <Typography variant="h5" fontWeight="bold">
                    {project.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{ mt: 1, lineHeight: 1.7 }}
                  >
                    {project.description}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      color: "#168044",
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
