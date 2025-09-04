import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  TextField,
  InputAdornment,
  Button,
  Paper,
} from "@mui/material";
import { Search, ArrowForward } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet"; // ✅ using react-helmet for SEO

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [blogPosts, setBlogPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // In a real application, this would fetch from your backend API
    const mockBlogPosts = [
      {
        id: 1,
        title: "The Future of Responsive Web Design in 2023",
        excerpt:
          "Explore the latest trends and techniques in responsive design that will dominate the web development landscape this year.",
        image:
          "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        date: "May 15, 2023",
        readTime: "5 min",
      },
      {
        id: 2,
        title: "How SEO Has Evolved with AI and Machine Learning",
        excerpt:
          "Discover how artificial intelligence is changing the SEO game and what it means for your digital marketing strategy.",
        image:
          "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        date: "April 28, 2023",
        readTime: "7 min",
      },
      {
        id: 3,
        title: "UX Best Practices for E-Commerce Conversion",
        excerpt:
          "Learn how subtle changes in user experience can significantly boost conversion rates for online stores.",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        date: "April 10, 2023",
        readTime: "6 min",
      },
      {
        id: 4,
        title: "Why Mobile-First Design is More Important Than Ever",
        excerpt:
          "With mobile traffic surpassing desktop, understand why a mobile-first approach is crucial for your digital success.",
        image:
          "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        date: "March 22, 2023",
        readTime: "4 min",
      },
    ];
    setBlogPosts(mockBlogPosts);
  }, []);

  const handleViewPost = (id) => {
    navigate(`/blog/${id}`);
  };

  return (
    <Container sx={{ py: 6 }}>
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>
          Digital Marketing Blog | Tips & Insights – Enrise SkillTech
        </title>
        <meta
          name="description"
          content="Read Enrise SkillTech blog for the latest insights on SEO, Social Media, Web Development, Google Ads, and Email Marketing."
        />
        <meta
          name="keywords"
          content="Digital Marketing Blog, SEO Tips, Social Media Marketing Insights, Google Ads Strategies, Email Marketing Tips"
        />
      </Helmet>

      {/* ✅ Page Headline & Intro */}
      <Typography variant="h2" align="center" gutterBottom sx={{ fontWeight: "bold" }}>
        Insights & Knowledge Hub
      </Typography>
      <Typography
        variant="h6"
        align="center"
        color="textSecondary"
        sx={{ mb: 6, maxWidth: "800px", mx: "auto" }}
      >
        Stay updated with the latest trends in digital marketing, SEO, social media,
        and web development. Our blog shares valuable strategies, industry news,
        and actionable tips to help businesses grow digitally.
      </Typography>

      {/* 🔎 Search Bar */}
      <Paper
        sx={{
          p: "2px 4px",
          display: "flex",
          alignItems: "center",
          maxWidth: 500,
          mx: "auto",
          mb: 6,
        }}
      >
        <TextField
          fullWidth
          placeholder="Search blog posts..."
          variant="standard"
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ ml: 1, flex: 1 }}
        />
      </Paper>

      {/* 📝 Blog Posts */}
      <Grid container spacing={4}>
        {blogPosts.map((post) => (
          <Grid item xs={12} key={post.id}>
            <Card
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                width: "100%",
                height: { xs: "auto", md: 250 },
              }}
            >
              <CardMedia
                component="img"
                sx={{
                  width: { xs: "100%", md: 300 },
                  height: { xs: 200, md: "100%" },
                  objectFit: "cover",
                }}
                image={post.image}
                alt={post.title}
              />
              <CardContent
                sx={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" paragraph>
                    {post.excerpt}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="caption" color="textSecondary">
                    {post.date} • {post.readTime} read
                  </Typography>
                  <Button
                    size="small"
                    endIcon={<ArrowForward />}
                    onClick={() => handleViewPost(post.id)}
                  >
                    Read More
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Blog;
