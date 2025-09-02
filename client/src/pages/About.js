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
      {/* Hero Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom>
            About Digital Eminence
          </Typography>
          <Typography variant="h6" align="center" sx={{ maxWidth: 800, margin: '0 auto' }}>
            We are a team of passionate digital experts dedicated to helping businesses thrive in the digital landscape.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        {/* Mission & Vision */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {/* Mission Card */}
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

          {/* Vision Card */}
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

        {/* Our Story */}
        <Box sx={{
          mb: 8,
          position: 'relative',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)',
          py: 8,
          px: 2,
          borderRadius: 2
        }}>
          {/* Decorative elements */}
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0.03,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000000' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            zIndex: 0
          }} />

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
            {/* Section Header */}
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  background: 'linear-gradient(135deg, #1976d2 0%, #115293 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Our Journey
              </Typography>
              <Divider sx={{
                width: 100,
                height: 4,
                backgroundColor: 'primary.main',
                mx: 'auto',
                mb: 3,
                borderRadius: 2
              }} />
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 600,
                  mx: 'auto',
                  fontStyle: 'italic'
                }}
              >
                From humble beginnings to digital excellence
              </Typography>
            </Box>

            {/* Timeline style story */}
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Box sx={{
                  p: 4,
                  background: 'white',
                  borderRadius: 2,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  position: 'relative',
                  '&:before': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    right: -20,
                    transform: 'translateY(-50%)',
                    width: 0,
                    height: 0,
                    borderTop: '20px solid transparent',
                    borderBottom: '20px solid transparent',
                    borderLeft: '20px solid white',
                    display: { xs: 'none', md: 'block' }
                  }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      mr: 2
                    }}>
                      1
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      The Beginning
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ lineHeight: 1.8, pl: 4 }}>
                    Founded in 2018, Digital Eminence began as a small team of digital enthusiasts with a big vision.
                    We started with just three people working from a cozy studio, fueled by passion and countless cups of coffee.
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                    alt="Our humble beginning"
                    sx={{
                      width: '100%',
                      maxWidth: 400,
                      borderRadius: 2,
                      boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
                    }}
                  />
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ my: 4 }} />

            <Grid container spacing={4} alignItems="center" flexDirection="row-reverse">
              <Grid item xs={12} md={6}>
                <Box sx={{
                  p: 4,
                  background: 'white',
                  borderRadius: 2,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  position: 'relative',
                  '&:before': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    left: -20,
                    transform: 'translateY(-50%)',
                    width: 0,
                    height: 0,
                    borderTop: '20px solid transparent',
                    borderBottom: '20px solid transparent',
                    borderRight: '20px solid white',
                    display: { xs: 'none', md: 'block' }
                  }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      mr: 2
                    }}>
                      2
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      Growth & Expansion
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ lineHeight: 1.8, pl: 4 }}>
                    Over the years, we've grown into a full-service digital agency, serving clients across various industries
                    and helping them navigate the complex digital landscape. Our team expanded to include experts in design,
                    development, and digital marketing.
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                    alt="Our growth journey"
                    sx={{
                      width: '100%',
                      maxWidth: 400,
                      borderRadius: 2,
                      boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
                    }}
                  />
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ my: 4 }} />

            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Box sx={{
                  p: 4,
                  background: 'white',
                  borderRadius: 2,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  position: 'relative',
                  '&:before': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    right: -20,
                    transform: 'translateY(-50%)',
                    width: 0,
                    height: 0,
                    borderTop: '20px solid transparent',
                    borderBottom: '20px solid transparent',
                    borderLeft: '20px solid white',
                    display: { xs: 'none', md: 'block' }
                  }
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      mr: 2
                    }}>
                      3
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      Today & Beyond
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ lineHeight: 1.8, pl: 4 }}>
                    Our journey has been marked by continuous learning, innovation, and a relentless focus on delivering
                    value to our clients. Today, we're proud to have a diverse team of experts who bring unique perspectives
                    and skills to every project, always pushing the boundaries of digital excellence.
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                    alt="Our team today"
                    sx={{
                      width: '100%',
                      maxWidth: 400,
                      borderRadius: 2,
                      boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
                    }}
                  />
                </Box>
              </Grid>
            </Grid>

            {/* Stats section */}
            <Box sx={{
              mt: 8,
              p: 4,
              background: 'linear-gradient(135deg, #1976d2 0%, #115293 100%)',
              borderRadius: 2,
              color: 'white',
              textAlign: 'center'
            }}>
              <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
                Our Journey in Numbers
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    5+
                  </Typography>
                  <Typography variant="h6">
                    Years of Excellence
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    150+
                  </Typography>
                  <Typography variant="h6">
                    Projects Completed
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    50+
                  </Typography>
                  <Typography variant="h6">
                    Happy Clients
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    15+
                  </Typography>
                  <Typography variant="h6">
                    Expert Team Members
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>

        {/* Team Section */}
        <Box sx={{ py: 8, background: 'linear-gradient(to bottom, #f8fafc 0%, #ffffff 100%)' }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3rem' },
                  background: 'linear-gradient(135deg, #1976d2 0%, #115293 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Meet Our Creative Team
              </Typography>
              <Divider sx={{
                width: 80,
                height: 4,
                backgroundColor: 'primary.main',
                mx: 'auto',
                mb: 2,
                borderRadius: 2
              }} />
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 600,
                  mx: 'auto',
                  fontStyle: 'italic'
                }}
              >
                The talented professionals behind Digital Eminence
              </Typography>
            </Box>

            {/* Merged Team Grid */}
            <Grid container spacing={4} justifyContent="center">
              {team.map((member, index) => (
                <Grid item xs={12} sm={6} md={6} key={index}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      height: 450,
                      textAlign: "center",
                      borderRadius: 2,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                      transition: "all 0.3s ease-in-out",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                        "& .member-image": {
                          transform: "scale(1.05)"
                        },
                        "& .social-icons": {
                          opacity: 1,
                          bottom: 20
                        }
                      }
                    }}
                  >
                    {/* Image */}
                    <Box sx={{ position: "relative", overflow: "hidden" }}>
                      <CardMedia
                        className="member-image"
                        component="img"
                        image={member.image}
                        alt={member.name}
                        sx={{
                          width: "100%",
                          height: 250,
                          objectFit: "cover",
                          transition: "transform 0.5s ease"
                        }}
                      />
                      <Box
                        className="social-icons"
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          display: "flex",
                          justifyContent: "center",
                          gap: 1,
                          opacity: 0,
                          transition: "all 0.3s ease",
                          pb: 1
                        }}
                      >
                        {[
                          { icon: <LinkedIn sx={{ fontSize: 20 }} />, color: "#0077b5" },
                          { icon: <Twitter sx={{ fontSize: 20 }} />, color: "#1da1f2" },
                          { icon: <Instagram sx={{ fontSize: 20 }} />, color: "#e4405f" }
                        ].map((social, i) => (
                          <IconButton
                            key={i}
                            sx={{
                              backgroundColor: "white",
                              color: social.color,
                              "&:hover": {
                                backgroundColor: social.color,
                                color: "white"
                              },
                              width: 36,
                              height: 36
                            }}
                          >
                            {social.icon}
                          </IconButton>
                        ))}
                      </Box>
                    </Box>

                    {/* Content */}
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {member.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="primary"
                        sx={{ fontWeight: 500, mb: 2 }}
                      >
                        {member.role}
                      </Typography>

                      {/* Skills tags */}
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 0.5,
                          justifyContent: "center",
                          mt: 2
                        }}
                      >
                        {["Strategy", "Design", "Development", "Marketing"]
                          .slice(0, 3)
                          .map((skill, i) => (
                            <Chip
                              key={i}
                              label={skill}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: "0.7rem", height: 24 }}
                            />
                          ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* CTA Section */}
            <Box sx={{
              textAlign: 'center',
              mt: 8,
              p: 4,
              background: 'linear-gradient(135deg, #1976d2 0%, #115293 100%)',
              borderRadius: 2,
              color: 'white'
            }}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                Want to Join Our Team?
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
                We're always looking for talented individuals to join our growing team.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1
                }}
              >
                View Open Positions
              </Button>
            </Box>
          </Container>
        </Box>
      </Container>
    </div>
  );
};

export default About;