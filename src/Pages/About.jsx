
import React from "react";
import {
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent
} from "@mui/material";
import {
  EmojiEvents,
  TrackChanges,
  Visibility,
  Engineering,
  Handshake,
  Verified,
  SupportAgent
} from "@mui/icons-material";
import { Link } from "react-router-dom";

function About() {
  const strengths = [
    {
      icon: <EmojiEvents />,
      title: "Sports-Focused Expertise",
      description:
        "Solutions designed around the needs of modern sports facilities."
    },
    {
      icon: <Verified />,
      title: "Quality Commitment",
      description:
        "Focus on quality materials, workmanship and lasting performance."
    },
    {
      icon: <Engineering />,
      title: "Professional Execution",
      description:
        "Careful planning and execution at every stage of the project."
    },
    {
      icon: <SupportAgent />,
      title: "Dedicated Support",
      description:
        "Client-focused assistance throughout the project journey."
    }
  ];

  return (
    <Box className="about-page">

      {/* ABOUT HERO */}
      {/* <Box className="about-hero"> */}
        {/* <Container maxWidth="xl"> */}
          {/* <Box className="about-hero-content"> */}

            {/* <Typography className="about-label">
              ABOUT US
            </Typography> */}

            {/* <Typography variant="h2" className="about-title">
              Building a Stronger
              <br />
              <span>Sports Tomorrow</span>
            </Typography> */}
{/* 
            <Typography className="about-description">
              At TURF AND TRACK, we are passionate about
              developing world-class sports infrastructure
              that inspires athletes, supports communities
              and creates opportunities for sporting excellence.
            </Typography> */}
{/* 
            <Button
              component={Link}
              to="/services"
              variant="contained"
              className="about-button"
            >
              Explore Our Services →
            </Button> */}

          {/* </Box> */}
        {/* </Container> */}
      {/* </Box> */}

      {/* COMPANY INTRODUCTION */}
      <Container maxWidth="lg">
        <Box className="c">

          <Typography variant="h4" className="section-heading">
            Who We Are
          </Typography>

          <Typography className="about-paragraph">
            At rohi/TURF AND TRACK, we specialise in designing,
            developing and transforming spaces into modern,
            functional and high-quality sports facilities.
            We believe that every sporting space should be
            designed to encourage participation, improve
            performance and create lasting value.
          </Typography>

          <Typography className="about-paragraph">
            We offer a wide range of sports infrastructure
            solutions for schools, colleges, sports academies,
            clubs, institutions and stadiums. From football
            turfs and running tracks to basketball courts,
            badminton courts and multi-purpose sports grounds,
            we aim to deliver facilities that meet the unique
            requirements of every project.
          </Typography>

          <Typography className="about-paragraph">
            What makes TURF AND TRACK different is our
            commitment to understanding every client's needs.
            Our approach focuses on proper site assessment,
            thoughtful design, quality materials and professional
            execution to create sports facilities built for
            performance and long-term use.
          </Typography>

          <Typography className="about-paragraph">
            Whether it is a school playground, a professional
            sports ground or a large-scale sports complex,
            we work towards transforming ideas into well-planned
            sporting spaces.
          </Typography>

          <Typography className="about-paragraph">
            Our goal is to contribute to the growth of sports
            infrastructure by creating spaces where talent
            can grow, athletes can perform and communities
            can come together.
          </Typography>

        </Box>

        {/* VISION AND MISSION */}
        <Grid container spacing={3} className="vision-mission">

         <Grid size={{ xs: 12, md: 6 }}>
            <Card className="about-info-card">
              <CardContent>
                <Visibility className="about-card-icon" />

                <Typography variant="h5">
                  Our Vision
                </Typography>

                <Typography>
                  To become a trusted name in sports
                  infrastructure development by creating
                  world-class sporting spaces that inspire
                  excellence and encourage future generations.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

           <Grid size={{ xs: 12, md: 6 }}>
            <Card className="about-info-card">
              <CardContent>
                <TrackChanges className="about-card-icon" />

                <Typography variant="h5">
                  Our Mission
                </Typography>

                <Typography>
                  To deliver reliable, innovative and
                  quality-focused sports infrastructure
                  solutions through thoughtful planning,
                  professional execution and customer
                  satisfaction.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

        </Grid>

        {/* WHY CHOOSE US */}
        <Box className="why-choose-section">

          <Typography variant="h4" className="section-heading">
            Why Choose TURF AND TRACK?
          </Typography>

          <Typography className="why-subtitle">
            We focus on quality, performance and customer
            satisfaction in every sports infrastructure project.
          </Typography>

          <Grid container spacing={3}>
            {strengths.map((item, index) => (
             <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Card className="strength-card">
                  <CardContent>
                    <Box className="strength-icon">
                      {item.icon}
                    </Box>

                    <Typography variant="h6">
                      {item.title}
                    </Typography>

                    <Typography>
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

        </Box>

        {/* FINAL CTA */}
        <Box className="about-cta">
          <Typography variant="h4">
            Let's Build Something Great Together!
          </Typography>

          <Typography>
            Have a sports infrastructure project in mind?
            Let's turn your vision into reality.
          </Typography>

          <Button
            component={Link}
            to="/services"
            variant="contained"
            className="about-button"
          >
            View Our Services →
          </Button>
        </Box>

      </Container>
    </Box>
  );
}

export default About;
