import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const GraphicsDesign = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Designs that Speak Your Brand’s Language
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        A strong visual identity is the backbone of every successful brand. At Enrise SkillTech, our graphics design team creates unique,
        professional, and impactful designs that leave a lasting impression on your customers.
      </Typography>

      {/* Our Graphics Design Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our Graphics Design Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Logo Design & Branding – A professional logo that defines your identity." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Social Media Creatives – Posts, Ads, Stories, and Carousels." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Marketing Materials – Brochures, Flyers, Business Cards, Banners." />
          </ListItem>
          <ListItem>
            <ListItemText primary="UI/UX Designs – Website & App design concepts." />
          </ListItem>
        </List>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Why Choose Our Graphics Design Services?
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Creative & innovative designers." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Designs tailored to your brand." />
          </ListItem>
          <ListItem>
            <ListItemText primary="High-quality visuals for online & offline use." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Affordable & professional service." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Get My Design Now
        </Button>
      </Box>
    </Container>
  );
};

export default GraphicsDesign;
