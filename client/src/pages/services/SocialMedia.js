import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const SocialMedia = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Turn Followers into Customers with Social Media Marketing
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Social media is where your customers spend most of their time. At Enrise SkillTech, we create strategies that help businesses engage audiences,
        increase brand awareness, and drive conversions across platforms like Facebook, Instagram, LinkedIn, Twitter, and YouTube.
      </Typography>

      {/* Our SMM Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our SMM Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Social Media Strategy & Planning – Tailored approach for your industry." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Content Creation – Posts, Reels, Videos, Stories & Ads." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Paid Ads Management – Targeted campaigns for better ROI." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Community Engagement – Handling comments, DMs, and reviews." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Analytics & Growth Tracking – Monthly reports & insights." />
          </ListItem>
        </List>
      </Box>

      {/* Benefits */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Benefits of Our SMM Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Build a loyal audience." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Improve customer engagement." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Generate qualified leads & sales." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Increase brand trust & authority." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Start My Social Media Campaign Today
        </Button>
      </Box>
    </Container>
  );
};

export default SocialMedia;
