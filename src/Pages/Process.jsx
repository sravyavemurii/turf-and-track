
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button
} from "@mui/material";

import {
  ConnectWithoutContact,
  Architecture,
  Engineering,
  Construction,
  Verified,
  EmojiEvents
} from "@mui/icons-material";

import { Link } from "react-router-dom";

const processSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We understand your requirements, project goals, preferred sports facilities and budget.",
    icon: <ConnectWithoutContact />
  },
  {
    number: "02",
    title: "Planning & Design",
    description:
      "Our team plans the layout, facility design, dimensions and suitable materials for your project.",
    icon: <Architecture />
  },
  {
    number: "03",
    title: "Site Assessment",
    description:
      "We evaluate the location, ground conditions, measurements and site preparation requirements.",
    icon: <Engineering />
  },
  {
    number: "04",
    title: "Construction & Installation",
    description:
      "We carry out the development and installation of the sports infrastructure according to the approved plan.",
    icon: <Construction />
  },
  {
    number: "05",
    title: "Quality Inspection",
    description:
      "We inspect the completed facility, checking finishing, safety and overall quality.",
    icon: <Verified />
  },
  {
    number: "06",
    title: "Final Handover",
    description:
      "Your sports facility is ready for use. We hand over the completed project to you.",
    icon: <EmojiEvents />
  }
];

function Process() {
  return (
    <Box className="process-page">

      {/* HERO SECTION */}
      <Box className="process-hero">
        <Container maxWidth="lg">
          <Typography variant="overline">
            HOW WE WORK
          </Typography>

          <Typography variant="h2" fontWeight="bold">
            OUR PROCESS
          </Typography>

          <Typography variant="h6" sx={{ mt: 2, maxWidth: 650 }}>
            From your vision to a fully developed sports facility,
            we make every step clear, planned and professional.
          </Typography>
        </Container>
      </Box>

      {/* INTRODUCTION */}
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Box className="process-intro">
          <Typography variant="overline" color="success.main">
            OUR APPROACH
          </Typography>

          <Typography variant="h3" fontWeight="bold" sx={{ my: 2 }}>
            From Concept to Completion
          </Typography>

          <Typography color="text.secondary" maxWidth="800px">
            Every successful sports facility starts with a good plan.
            At TURF AND TRACK, we follow a structured development
            process to turn your ideas into functional sports and
            recreation spaces.
          </Typography>
        </Box>

        {/* PROCESS STEPS */}
        <Grid container spacing={3} sx={{ mt: 4 }}>
          {processSteps.map((step) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={step.number}
            >
              <Card className="process-card">
                <CardContent>
                  <Typography
                    className="process-number"
                    variant="h4"
                    fontWeight="bold"
                  >
                    {step.number}
                  </Typography>

                  <Box className="process-icon">
                    {step.icon}
                  </Box>

                  <Typography variant="h6" fontWeight="bold" sx={{ my: 2 }}>
                    {step.title}
                  </Typography>

                  <Typography color="text.secondary">
                    {step.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* FINAL CTA */}
        <Box className="process-cta">
          <Typography variant="h4" fontWeight="bold">
            Ready to Start Your Project?
          </Typography>

          <Typography sx={{ mt: 2, mb: 3 }}>
            Let's discuss your ideas and build a sports facility
            that brings your vision to life.
          </Typography>

          <Button
            variant="contained"
            color="error"
            component={Link}
            to="/projects"
          >
            Explore Our Projects
          </Button>
        </Box>

      </Container>
    </Box>
  );
}

export default Process;
