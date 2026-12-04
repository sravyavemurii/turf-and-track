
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
  Verified,
  SupportAgent,
  SportsSoccer,
  SportsCricket,
  DirectionsRun,
  SportsBasketball,
  SportsTennis,
  SportsVolleyball,
  ChildCare,
  FitnessCenter
} from "@mui/icons-material";
// import QuoteForm from "../Components/Quote"
function About() {

  const strengths = [
    {
      icon: <EmojiEvents />,
      title: "Sports-Focused Expertise",
      description:
        "Specialised solutions for a wide range of indoor and outdoor sports facilities."
    },
    {
      icon: <Verified />,
      title: "Quality Commitment",
      description:
        "Quality materials and workmanship for durable, reliable sports infrastructure."
    },
    {
      icon: <Engineering />,
      title: "Professional Execution",
      description:
        "Thoughtful planning, site assessment and professional project execution."
    },
    {
      icon: <SupportAgent />,
      title: "Dedicated Support",
      description:
        "Understanding client requirements and providing support throughout the project."
    }
  ];

  const facilities = [
    {
      icon: <SportsSoccer />,
      title: "Football Facilities",
      description:
        "5-a-side, 7-a-side football turfs, futsal courts and professional football grounds."
    },
    {
      icon: <SportsCricket />,
      title: "Cricket Facilities",
      description:
        "Cricket grounds, box cricket, practice nets and artificial cricket pitches."
    },
    {
      icon: <DirectionsRun />,
      title: "Running Tracks & Athletics",
      description:
        "Running tracks, jogging tracks, athletic tracks and fitness zones."
    },
    {
      icon: <SportsBasketball />,
      title: "Basketball & Volleyball",
      description:
        "Indoor and outdoor basketball courts and volleyball courts."
    },
    {
      icon: <SportsTennis />,
      title: "Tennis & Badminton",
      description:
        "Tennis courts, indoor and outdoor badminton courts and squash facilities."
    },
    {
      icon: <SportsVolleyball />,
      title: "Pickleball & Paddle",
      description:
        "Modern pickleball courts and paddle sports facilities."
    },
    {
      icon: <FitnessCenter />,
      title: "Indoor Sports Facilities",
      description:
        "Indoor sports arenas, multi-purpose courts, indoor squash and recreational spaces."
    },
    {
      icon: <ChildCare />,
      title: "Kids Play Areas",
      description:
        "Indoor and outdoor playgrounds, soft play, ball pits, slides, swings and climbing structures."
    },
    {
      icon: <EmojiEvents />,
      title: "Outdoor Games & Recreation",
      description:
        "Skating areas, outdoor activity zones, recreational play areas and community spaces."
    }
  ];

  return (
    <Box className="about-page">

      <Container maxWidth="lg">

        {/* COMPANY INTRODUCTION */}
        <Box className="about-intro">

          <Typography className="about-label">
            ABOUT US
          </Typography>

          <Typography variant="h4" className="section-heading">
            Who We Are
          </Typography>

          <Typography className="about-paragraph">
            At <b>ROHI / TURF AND TRACK</b>, we specialise
            in designing, developing and transforming spaces
            into modern, functional and high-quality sports
            facilities. We believe every sporting space should
            encourage participation, improve performance and
            create lasting value.
          </Typography>

          <Typography className="about-paragraph">
            We provide a wide range of sports infrastructure
            solutions for schools, colleges, sports academies,
            clubs, institutions, residential communities and
            stadiums. From football turfs and cricket grounds
            to running tracks, basketball courts, tennis courts,
            badminton courts and multi-purpose sports facilities,
            we aim to meet the unique requirements of every project.
          </Typography>

          <Typography className="about-paragraph">
            Our facilities also include box cricket, futsal,
            indoor squash, pickleball, paddle courts, indoor
            sports arenas, kids' indoor and outdoor play areas,
            and various outdoor recreational facilities.
          </Typography>

          <Typography className="about-paragraph">
            What makes ROHI / TURF AND TRACK different is our
            commitment to understanding every client's needs.
            Our approach focuses on proper site assessment,
            thoughtful design, quality materials and professional
            execution to create facilities built for performance,
            safety and long-term use.
          </Typography>

          <Typography className="about-paragraph">
            Whether it is a school playground, a professional
            sports ground, an indoor sports arena, a kids'
            play area or a large-scale sports complex, we work
            towards transforming ideas into well-planned
            sporting spaces.
          </Typography>

          <Typography className="about-paragraph">
            Our goal is to contribute to the growth of sports
            infrastructure by creating spaces where talent can
            grow, athletes can perform, children can play and
            communities can come together.
          </Typography>

        </Box>

        {/* OUR FACILITIES */}
        <Box className="facilities-section">

          <Typography variant="h4" className="section-heading">
            Our Sports Infrastructure Solutions
          </Typography>

          <Typography className="why-subtitle">
            Explore our wide range of indoor, outdoor and
            recreational sports infrastructure solutions.
          </Typography>

          <Grid container spacing={3}>
            {facilities.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Card className="facility-card">
                  <CardContent>
                    <Box className="facility-icon">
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
            Why Choose ROHI / TURF AND TRACK?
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
            component="a"
            href="https://wa.me/91YOURNUMBER?text=Hi%20ROHI%20TURF%20AND%20TRACK%2C%20I%20am%20interested%20in%20a%20sports%20infrastructure%20project."
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            className="about-button"
          >
            Enquire Now →
          </Button>

        </Box>

      </Container>
    </Box>
  );
}

export default About;
