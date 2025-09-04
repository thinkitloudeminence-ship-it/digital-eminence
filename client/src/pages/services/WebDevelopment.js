import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const WebDevelopment = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Build a Website that Works for Your Business
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Your website is your digital storefront. At Enrise SkillTech, we design and develop websites that are fast, user-friendly,
        mobile-responsive, and SEO-optimized to ensure your customers have the best online experience.
      </Typography>

      {/* Our Web Development Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our Web Development Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Custom Business Websites – Tailored to your brand." />
          </ListItem>
          <ListItem>
            <ListItemText primary="E-Commerce Websites – Online stores with secure checkout." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Landing Pages – Conversion-focused designs." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Website Maintenance – Security updates, bug fixing & support." />
          </ListItem>
        </List>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Why Choose Enrise SkillTech for Web Development?
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="100% responsive & mobile-friendly websites." />
          </ListItem>
          <ListItem>
            <ListItemText primary="SEO-friendly coding." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Secure & scalable development." />
          </ListItem>
          <ListItem>
            <ListItemText primary="User-focused design." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Build My Website Today
        </Button>
      </Box>
    </Container>
  );
};

export default WebDevelopment;
