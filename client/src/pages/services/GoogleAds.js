import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const GoogleAds = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Get Instant Traffic & Conversions with Google Ads
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Google Ads is one of the fastest ways to generate leads, sales, and brand awareness. At Enrise SkillTech,
        we design and manage high-performing PPC campaigns that target the right audience at the right time.
      </Typography>

      {/* Our Google Ads Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our Google Ads Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Search Ads – Appear at the top of Google search results." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Display Ads – Reach audiences with creative banners." />
          </ListItem>
          <ListItem>
            <ListItemText primary="YouTube Ads – Video ads for massive engagement." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Remarketing Campaigns – Reconnect with past visitors." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Conversion Tracking – Monitor and maximize ROI." />
          </ListItem>
        </List>
      </Box>

      {/* Benefits of PPC */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Benefits of PPC with Enrise SkillTech:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Instant visibility on Google." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Highly targeted campaigns." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Cost-effective lead generation." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Detailed performance reports." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Run My Google Ads Today
        </Button>
      </Box>
    </Container>
  );
};

export default GoogleAds;
