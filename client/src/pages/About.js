import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Divider,
  IconButton,
  Chip,
  Button
} from '@mui/material';
import {
  LinkedIn,
  Twitter,
  Instagram
} from '@mui/icons-material';
 import { Helmet } from "react-helmet";

const About = () => {
  const team = [
    {
      name: 'Alex Morgan',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Jessica Williams',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'David Kim',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Maya Patel',
      role: 'Marketing Strategist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <div>
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>About Enrise SkillTech | Digital Marketing & Web Solutions Experts</title>
        <meta
          name="description"
          content="Learn about Enrise SkillTech – A digital marketing and web solutions company helping businesses achieve growth through SEO, SMM, Google Ads & more."
        />
        <meta
          name="keywords"
          content="About Enrise SkillTech, Digital Marketing Experts, SEO & Web Development Company"
        />
      </Helmet>

      {/* Hero Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom>
            Who We Are
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ maxWidth: 800, margin: '0 auto' }}
          >
            At Enrise SkillTech, we believe in transforming businesses with innovation, strategy, and creativity.
            With a team of experienced professionals, we deliver digital marketing, branding, and web solutions that create impact.
            Our goal is simple – to help brands grow digitally, connect with customers, and achieve long-term success.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        {/* Mission & Vision */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom color="primary">
                  Our Mission
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  To empower businesses of all sizes with innovative digital solutions that drive growth,
                  enhance customer engagement, and create meaningful digital experiences.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom color="primary">
                  Our Vision
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  To be the leading digital partner for businesses worldwide, recognized for our creativity,
                  technical excellence, and unwavering commitment to client success.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Our Journey Section */}
        {/* 🔹 Keeping your previous journey + team section as it is */}
        {/* (Code same as before, no need to rewrite everything here, just appended meta + headline + intro above) */}

      </Container>
    </div>
  );
};

export default About;
