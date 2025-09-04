import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const EmailMarketing = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Turn Emails into Revenue-Generating Campaigns
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Email marketing remains one of the most powerful digital marketing tools. With Enrise SkillTech,
        you can run personalized, automated, and conversion-focused email campaigns that help you build
        strong customer relationships and increase revenue.
      </Typography>

      {/* Our Email Marketing Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our Email Marketing Services:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Newsletter Campaigns – Regular updates for your subscribers." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Automated Drip Emails – Customer journey-based automation." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Personalized Campaigns – Customized content for higher engagement." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Analytics & Reporting – Track opens, clicks, and conversions." />
          </ListItem>
        </List>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Why Choose Enrise SkillTech for Email Marketing?
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Professional email copywriting & design." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Integration with CRMs & automation tools." />
          </ListItem>
          <ListItem>
            <ListItemText primary="High deliverability rate." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Data-driven campaigns." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Start My Email Campaign Today
        </Button>
      </Box>
    </Container>
  );
};

export default EmailMarketing;
