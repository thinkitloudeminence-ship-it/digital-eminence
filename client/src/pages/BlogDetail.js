import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Chip,
  Divider,
} from '@mui/material';

const BlogDetail = () => {
  const { id } = useParams();
  const [blogPost, setBlogPost] = useState(null);

  useEffect(() => {
    // In a real application, this would fetch from your backend API based on the id
    const mockBlogPost = {
      id: 1,
      title: 'The Future of Responsive Web Design in 2023',
      content: `
        <p>Responsive web design has come a long way since Ethan Marcotte first coined the term in 2010. As we move further into 2023, several trends and techniques are shaping the future of how we design for the web.</p>
        
        <h3>CSS Container Queries</h3>
        <p>While media queries have been the cornerstone of responsive design, container queries are set to revolutionize how we approach component-level responsiveness. Instead of relying on viewport size, container queries allow elements to respond to the size of their containing element.</p>
        
        <h3>Responsive Typography Evolution</h3>
        <p>Fluid typography continues to evolve with new CSS functions like min(), max(), and clamp() making it easier to create typography that scales smoothly across viewports without requiring multiple breakpoints.</p>
        
        <h3>Mobile-First to Component-First</h3>
        <p>The industry is gradually shifting from a strict mobile-first approach to a component-first methodology. This approach focuses on designing components that work in any context, regardless of the device or container size.</p>
        
        <p>As we look to the future, it's clear that responsive design will continue to be a critical aspect of web development, with new technologies and methodologies making it more powerful and flexible than ever before.</p>
      `,
      image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      date: 'May 15, 2023',
      readTime: '5 min',
      tags: ['Web Design', 'Responsive Design', 'CSS', 'Frontend'],
    };
    setBlogPost(mockBlogPost);
  }, [id]);

  if (!blogPost) {
    return <div>Loading...</div>;
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h2" gutterBottom>
        {blogPost.title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Typography variant="body2" color="textSecondary">
          {blogPost.date} • {blogPost.readTime} read
        </Typography>
      </Box>
      <Box sx={{ mb: 3 }}>
        {blogPost.tags.map((tag, index) => (
          <Chip key={index} label={tag} sx={{ mr: 1, mb: 1 }} />
        ))}
      </Box>
      <Box
        component="img"
        src={blogPost.image}
        alt={blogPost.title}
        sx={{ width: '100%', borderRadius: 2, mb: 4 }}
      />
      <Divider sx={{ mb: 4 }} />
      <Box
        dangerouslySetInnerHTML={{ __html: blogPost.content }}
        sx={{
          '& h3': {
            mt: 4,
            mb: 2,
          },
          '& p': {
            mb: 2,
            lineHeight: 1.8,
          },
        }}
      />
    </Container>
  );
};

export default BlogDetail;