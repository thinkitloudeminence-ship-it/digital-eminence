import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Avatar,
  Button,
} from "@mui/material";
import {
  Web,
  DesignServices,
  TrendingUp,
  People,
  Email,
  Search,
  Campaign,
} from "@mui/icons-material";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Search Engine Optimization (SEO)",
      description:
        "Boost your website rankings, increase visibility, and attract quality traffic with our result-driven SEO strategies.",
      icon: <Search sx={{ fontSize: 34 }} />,
      path: "/services/seo"
    },
    {
      title: "Social Media Marketing (SMM)",
      description:
        "Engage your audience, build brand awareness, and drive sales with impactful social media campaigns.",
      icon: <People sx={{ fontSize: 34 }} />,
      path: "/services/social-media"
    },
    {
      title: "Graphics Design",
      description:
        "Creative designs that represent your brand identity – from logos to marketing materials, we craft visuals that stand out.",
      icon: <DesignServices sx={{ fontSize: 34 }} />,
      path: "/services/graphics-design"
    },
    {
      title: "Web Development",
      description:
        "Custom websites that are fast, responsive, and business-focused to give your brand a strong online presence.",
      icon: <Web sx={{ fontSize: 34 }} />,
      path: "/services/web-development"
    },
    {
      title: "Google Ads (PPC)",
      description:
        "Run targeted ad campaigns on Google to reach the right audience and maximize ROI.",
      icon: <Campaign sx={{ fontSize: 34 }} />,
      path: "/services/google-ads"
    },
    {
      title: "Email Marketing",
      description:
        "Build relationships, nurture leads, and increase conversions with strategic email campaigns.",
      icon: <Email sx={{ fontSize: 34 }} />,
      path: "/services/email-marketing"
    },
  ];

  const handleServiceClick = (path) => {
    navigate(path);
  };

  return (
    <div>
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>
          Our Services | SEO, SMM, Web Development, Google Ads – Enrise SkillTech
        </title>
        <meta
          name="description"
          content="Explore Enrise SkillTech services – SEO, Social Media Marketing, Graphics Design, Web Development, Google Ads, and Email Marketing for business growth."
        />
        <meta
          name="keywords"
          content="Digital Marketing Services, SEO, Social Media Marketing, Google Ads, Web Development, Email Marketing, Graphics Design"
        />
      </Helmet>

      <Container sx={{ py: 8 }}>
        {/* Heading */}
        <Typography
          variant="h2"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          Our Services – Digital Solutions for Every Business
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="textSecondary"
          sx={{ mb: 8 }}
        >
          Explore our wide range of services designed to help your business grow,
          connect, and succeed in the digital world.
        </Typography>

        {/* Services Flexbox */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
          }}
        >
          {services.map((service, index) => (
            <Card
              key={index}
              sx={{
                flex: "1 1 calc(33.333% - 32px)", // ✅ 3 cards per row (responsive)
                maxWidth: "380px",
                textAlign: "center",
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                "&:hover": { boxShadow: 6, transform: "translateY(-6px)" },
              }}
            >
              <Box sx={{ p: 4 }}>
                <Avatar
                  sx={{
                    bgcolor: "primary.main",
                    mb: 3,
                    width: 70,
                    height: 70,
                    mx: "auto",
                  }}
                >
                  {service.icon}
                </Avatar>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{ mb: 3 }}
                  >
                    {service.description}
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => handleServiceClick(service.path)}
                    sx={{
                      borderRadius: "50px",
                      textTransform: "none",
                      fontWeight: "bold"
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Box>
            </Card>
          ))}
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <Typography variant="h5" gutterBottom>
            Ready to grow your business with us?
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 2, px: 4, borderRadius: "50px", textTransform: "none" }}
          >
            Request a Quote
          </Button>
        </Box>
      </Container>
    </div>
  );
};

export default Services;