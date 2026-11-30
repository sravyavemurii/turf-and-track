
import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Button
} from "@mui/material";

import {
  SportsSoccer,
  Layers,
  Stadium,
  ChildCare,
  LightMode,
  Architecture
} from "@mui/icons-material";

import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    title: "Sports Facility Development",
    description:
      "Complete development of football grounds, cricket grounds, basketball courts, tennis courts and other sports facilities.",
    icon: <SportsSoccer />
  },
   {
    title: "Indoor Sports Infrastructure",
    description:
      "Modern indoor sports facilities including badminton courts, squash courts and multi-sport spaces.",
    icon: <Stadium />
  },
  {
    title: "Synthetic Flooring & Turf Installation",
    description:
      "Installation of artificial turf, synthetic surfaces and high-quality sports flooring for different sports.",
    icon: <Layers />
  },
 
  {
    title: "Children's Play Area Development",
    description:
      "Safe and engaging playgrounds with outdoor play equipment, safety flooring and recreational spaces.",
    icon: <ChildCare />
  },
  {
    title: "Sports Lighting & Fencing",
    description:
      "Sports facility lighting, court fencing and supporting infrastructure for safe and comfortable play.",
    icon: <LightMode />
  },
  {
    title: "Design, Planning & Consultation",
    description:
      "Professional space planning, layout design and project consultation to bring your sports facility ideas to life.",
    icon: <Architecture />
  }
];

function Services() {
  return (
    <Box className="services-page">

      {/* HERO SECTION */}
      <Box className="services-hero">
        <Container>
          <Typography variant="h2">
            OUR SERVICES
          </Typography>

          <Typography variant="h6">
            Building world-class sports infrastructure
            with quality, innovation and expertise.
          </Typography>
        </Container>
      </Box>

      {/* SERVICES SECTION */}
      <Container className="services-container">

        <Typography variant="h4" className="services-heading">
          What We Offer
        </Typography>

        <Typography className="services-subheading">
          Complete sports infrastructure solutions
          designed to turn your vision into reality.
        </Typography>

        <Grid container spacing={3}>
          {services.map((service, index) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={index}
            >
              <Card className="service-card">
                <CardContent>

                  <Box className="service-icon">
                    {service.icon}
                  </Box>

                  <Typography
                    variant="h6"
                    className="service-title"
                  >
                    {service.title}
                  </Typography>

                  <Typography className="service-description">
                    {service.description}
                  </Typography>

                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CALL TO ACTION */}
        <Box className="services-cta">

          <Typography variant="h4">
            Planning Your Sports Facility?
          </Typography>

          <Typography>
            Let's discuss your project and build something great together.
          </Typography>

          <Button
            component={Link}
            to="/projects"
            variant="contained"
            className="services-button"
          >
            Explore Our Projects
          </Button>

        </Box>

      </Container>
    </Box>
  );
}

export default Services;
