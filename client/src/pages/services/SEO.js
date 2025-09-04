import React from "react";
import { Container, Typography, Box, List, ListItem, ListItemText, Button } from "@mui/material";

const SEO = () => {
  return (
    <Container sx={{ py: 10 }}>
      {/* Headline */}
      <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
        Rank Higher, Grow Faster with Our SEO Services
      </Typography>

      {/* Intro Paragraph */}
      <Typography variant="body1" sx={{ mb: 4 }}>
        Every business today needs online visibility. Without ranking on Google’s first page, your potential customers will never find you.
        At Enrise SkillTech, we specialize in result-driven SEO services that help websites achieve top rankings, attract qualified traffic, and increase sales.
      </Typography>

      {/* Our SEO Services */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Our SEO Services Include:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Keyword Research & Strategy – Identifying the best keywords for your industry." />
          </ListItem>
          <ListItem>
            <ListItemText primary="On-Page SEO – Optimizing content, titles, meta tags, and internal linking." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Technical SEO – Site speed, mobile optimization, schema markup, crawlability." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Off-Page SEO & Link Building – Building authority with quality backlinks." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Local SEO – Google My Business optimization & location-based ranking." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Content Optimization – Creating SEO-friendly, engaging content." />
          </ListItem>
        </List>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Why Choose Enrise SkillTech for SEO?
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Proven track record of improving rankings." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Monthly performance reports & transparency." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Customized strategies for each business." />
          </ListItem>
          <ListItem>
            <ListItemText primary="White-hat SEO techniques only." />
          </ListItem>
        </List>
      </Box>

      {/* Call-to-Action */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" color="primary" size="large">
          👉 Boost My Google Ranking Today
        </Button>
      </Box>
    </Container>
  );
};

export default SEO;
