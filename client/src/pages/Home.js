import React from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  Avatar,
  Paper,
} from '@mui/material';
import {
  Web,
  DesignServices,
  TrendingUp,
  People,
  FormatQuote,
} from '@mui/icons-material';

const Home = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom websites and web applications built with the latest technologies.',
      icon: <Web sx={{ fontSize: 40 }} />,
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design solutions that enhance usability and engagement.',
      icon: <DesignServices sx={{ fontSize: 40 }} />,
    },
    {
      title: 'Digital Marketing',
      description: 'Comprehensive strategies to increase your online visibility.',
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
    },
    {
      title: 'Social Media Management',
      description: 'Engage your audience and grow your brand on social platforms.',
      icon: <People sx={{ fontSize: 40 }} />,
    },
  ];

  const testimonials = [
    {
      text: "Digital Eminence transformed our online presence completely. Their team was professional and delivered beyond our expectations.",
      author: "Sarah Johnson, CEO TechSolutions Inc.",
    },
    {
      text: "Working with Digital Eminence has been a game-changer for our business. Our website traffic increased by 200% in just three months!",
      author: "Michael Chen, Marketing Director GrowthLab",
    },
    {
      text: "The team at Digital Eminence understands our vision and executes it perfectly. They're responsive, innovative, and truly care about our success.",
      author: "Emily Rodriguez, Founder Bella Boutique",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 12,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom>
            Elevate Your Digital Presence
          </Typography>
          <Typography variant="h5" sx={{ mb: 4 }}>
            We create innovative digital solutions that drive growth and engagement for your business.
          </Typography>
          <Button variant="contained" color="secondary" size="large">
            Get Started Today
          </Button>
        </Container>
      </Box>

{/* Services Preview */}
<Container sx={{ py: 8 }}>
  <Typography variant="h3" align="center" gutterBottom>
    Our Services
  </Typography>
  <Typography
    variant="h6"
    align="center"
    color="textSecondary"
    sx={{ mb: 6 }}
  >
    Comprehensive digital solutions tailored to your needs
  </Typography>

  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "stretch",
      gap: 3,
      flexWrap: "nowrap", // ✅ no wrap, always in one row
    }}
  >
    {services.map((service, index) => (
      <Card
        key={index}
        sx={{
          flex: "1 1 0", // ✅ equal width
          minHeight: 250, // ✅ same height for all cards
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
          p: 2,
        }}
      >
        <CardContent>
          <Avatar sx={{ bgcolor: "primary.main", mb: 2, mx: "auto" }}>
            {service.icon}
          </Avatar>
          <Typography variant="h6" gutterBottom>
            {service.title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {service.description}
          </Typography>
        </CardContent>
      </Card>
    ))}
  </Box>

  <Box sx={{ textAlign: "center", mt: 4 }}>
    <Button variant="outlined" color="primary" size="large">
      View All Services
    </Button>
  </Box>
</Container>


{/* Why Choose Us */}
<Box sx={{ bgcolor: "grey.100", py: 8 }}>
  <Container maxWidth="lg">
    <Typography variant="h3" align="center" gutterBottom>
      Why Choose Us
    </Typography>

    <Box
      sx={{
        mt: 4,
        display: "flex",
        justifyContent: "center",
        gap: 3,
        flexWrap: "nowrap", // ❌ no wrap, always in one row
      }}
    >
      {[
        {
          value: "95%",
          title: "Client Satisfaction",
          desc: "Our clients consistently rate our services as exceptional and value-driven.",
        },
        {
          value: "150+",
          title: "Projects Completed",
          desc: "We've successfully delivered digital solutions across various industries.",
        },
        {
          value: "5+",
          title: "Years Experience",
          desc: "Years of expertise in creating innovative digital experiences.",
        },
      ].map((item, index) => (
        <Box
          key={index}
          sx={{
            flex: "1 1 0",
            bgcolor: "white",
            p: 4,
            borderRadius: 3,
            boxShadow: 2,
            textAlign: "center",
            minHeight: 220, // ✅ ensures same card height
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            transition: "0.3s",
            "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
          }}
        >
          <Typography variant="h3" color="primary" gutterBottom>
            {item.value}
          </Typography>
          <Typography variant="h6" gutterBottom>
            {item.title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {item.desc}
          </Typography>
        </Box>
      ))}
    </Box>
  </Container>
</Box>



     {/* Testimonials */}
<Container sx={{ py: 8 }}>
  <Typography variant="h3" align="center" gutterBottom>
    What Our Clients Say
  </Typography>

  <Box
    sx={{
      mt: 4,
      display: "flex",
      justifyContent: "center",
      gap: 3,
      flexWrap: "nowrap", // ✅ no wrapping, always in one row
    }}
  >
    {testimonials.map((testimonial, index) => (
      <Paper
        key={index}
        sx={{
          flex: "1 1 0", // ✅ equal width cards
          minHeight: 220, // ✅ same height for all
          p: 3,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <FormatQuote
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            fontSize: 48,
            color: "primary.light",
            opacity: 0.2,
          }}
        />
        <Typography
          variant="body1"
          sx={{ fontStyle: "italic", mb: 2, flexGrow: 1 }}
        >
          "{testimonial.text}"
        </Typography>
        <Typography variant="subtitle1" color="primary" align="right">
          — {testimonial.author}
        </Typography>
      </Paper>
    ))}
  </Box>
</Container>


     {/* CTA Section */}
<Box sx={{ bgcolor: "white", py: 10 }}>
  <Container maxWidth="md" sx={{ textAlign: "center" }}>
    <Box
      sx={{
        p: 6,
        borderRadius: 4,
        boxShadow: 3,
        bgcolor: "grey.50",
      }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{ fontWeight: "bold", color: "text.primary" }}
      >
        Ready to Transform Your Digital Presence?
      </Typography>
      <Typography
        variant="h6"
        sx={{ mb: 4, color: "text.secondary" }}
      >
        Let’s discuss how we can help you achieve your business goals
      </Typography>
      <Button
        variant="contained"
        color="primary"
        size="large"
        sx={{
          px: 4,
          py: 1.5,
          borderRadius: "50px",
          textTransform: "none",
          fontSize: "1.1rem",
          fontWeight: "bold",
        }}
      >
        Get Started Today
      </Button>
    </Box>
  </Container>
</Box>

    </div>
  );
};

export default Home;