import React from "react";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Box,
  Avatar,
  Paper,
} from "@mui/material";
import {
  Web,
  DesignServices,
  TrendingUp,
  People,
  FormatQuote,
  Email,
  AdsClick,
} from "@mui/icons-material";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SEO from "./services/SEO";
import SocialMedia from "./services/SocialMedia";
import WebDevelopment from "./services/WebDevelopment";
import GraphicsDesign from "./services/GraphicsDesign";
import GoogleAds from "./services/GoogleAds";
import EmailMarketing from "./services/EmailMarketing";

const Home = () => {
  const services = [
    {
      title: "Search Engine Optimization",
      description:
        "Boost your rankings with our proven SEO strategies tailored for business growth.",
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      route: "/services/seo",
    },
    {
      title: "Social Media Marketing",
      description:
        "Engage your audience and grow your brand with our creative SMM campaigns.",
      icon: <People sx={{ fontSize: 40 }} />,
      route: "/services/socialmedia",
    },
    {
      title: "Web Development",
      description:
        "Custom websites and applications built with modern, scalable technologies.",
      icon: <Web sx={{ fontSize: 40 }} />,
      route: "/services/webdevelopment",
    },
    {
      title: "Graphics Design",
      description:
        "Eye-catching visuals and branding solutions to make your business stand out.",
      icon: <DesignServices sx={{ fontSize: 40 }} />,
      route: "/services/graphicsdesign",
    },
    {
      title: "Google Ads / PPC",
      description:
        "Drive instant traffic and sales with our optimized Google Ads campaigns.",
      icon: <AdsClick sx={{ fontSize: 40 }} />,
      route: "/services/googleads",
    },
    {
      title: "Email Marketing",
      description:
        "Build lasting customer relationships with targeted email marketing.",
      icon: <Email sx={{ fontSize: 40 }} />,
      route: "/services/emailmarketing",
    },
  ];

  const testimonials = [
    {
      text: "Enrise SkillTech transformed our online presence completely. Their team was professional and delivered beyond our expectations.",
      author: "Sarah Johnson, CEO TechSolutions Inc.",
    },
    {
      text: "Working with Enrise SkillTech has been a game-changer for our business. Our website traffic increased by 200% in just three months!",
      author: "Michael Chen, Marketing Director GrowthLab",
    },
    {
      text: "The team at Enrise SkillTech understands our vision and executes it perfectly. They're responsive, innovative, and truly care about our success.",
      author: "Emily Rodriguez, Founder Bella Boutique",
    },
  ];

  return (
    <div>
      {/* 🔹 SEO Meta Tags */}
      <Helmet>
        <title>
          Enrise SkillTech | Digital Marketing & Web Development Company
        </title>
        <meta
          name="description"
          content="Grow your business with Enrise SkillTech – Experts in SEO, Social Media Marketing, Web Development, Google Ads, Graphics Design & Email Marketing."
        />
        <meta
          name="keywords"
          content="Enrise SkillTech, Digital Marketing Company, SEO Services, Web Development, Social Media Marketing, Google Ads Agency, Email Marketing"
        />
      </Helmet>

      {/* 🔹 Hero Section */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          py: 12,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom>
            Empowering Businesses with Digital Growth
          </Typography>
          <Typography variant="h6" sx={{ mb: 4 }}>
            Welcome to Enrise SkillTech, your trusted digital partner. We provide result-driven solutions in SEO,
            Social Media Marketing, Graphics Design, Web Development, Google Ads, and Email Marketing. Our mission
            is to help businesses grow, engage audiences, and achieve measurable success.
          </Typography>
          <Button variant="contained" color="secondary" size="large">
            Get Started Today
          </Button>
        </Container>
      </Box>

      {/* 🔹 Services Preview */}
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
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {services.map((service, index) => (
            <Card
              key={index}
              sx={{
                textAlign: "center",
                p: 2,
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
              }}
            >
              <CardContent>
                <Avatar sx={{ bgcolor: "primary.main", mb: 2, mx: "auto" }}>
                  {service.icon}
                </Avatar>
                <Typography variant="h6" gutterBottom>
                  {service.title}
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  {service.description}
                </Typography>
                {/* Button linking to service page */}
                <Button
                  variant="contained"
                  color="primary"
                  component={Link}
                  to={service.route}
                  sx={{ mt: 2 }}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button variant="outlined" color="primary" size="large">
            View All Services
          </Button>
        </Box>
      </Container>

      {/* 🔹 Why Choose Us */}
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
              flexWrap: "wrap",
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
                  flex: "1 1 250px",
                  bgcolor: "white",
                  p: 4,
                  borderRadius: 3,
                  boxShadow: 2,
                  textAlign: "center",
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

      {/* 🔹 Testimonials */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          What Our Clients Say
        </Typography>

        <Box
          sx={{
            mt: 4,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {testimonials.map((testimonial, index) => (
            <Paper
              key={index}
              sx={{
                p: 3,
                position: "relative",
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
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
              <Typography variant="body1" sx={{ fontStyle: "italic", mb: 2 }}>
                "{testimonial.text}"
              </Typography>
              <Typography variant="subtitle1" color="primary" align="right">
                — {testimonial.author}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* 🔹 CTA Section */}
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
            <Typography variant="h6" sx={{ mb: 4, color: "text.secondary" }}>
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
