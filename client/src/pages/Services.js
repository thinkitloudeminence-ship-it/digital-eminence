import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Avatar,
  Button,
} from '@mui/material';
import {
  Web,
  DesignServices,
  TrendingUp,
  People,
  ShoppingCart,
  Search,
} from '@mui/icons-material';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description:
        'Custom websites and web applications built with the latest technologies for optimal performance and user experience.',
      icon: <Web sx={{ fontSize: 34 }} />,
      startingPrice: 1999,
    },
    {
      title: 'UI/UX Design',
      description:
        'User-centered design solutions that enhance usability, engagement, and conversion rates.',
      icon: <DesignServices sx={{ fontSize: 34 }} />,
      startingPrice: 1499,
    },
    {
      title: 'Digital Marketing',
      description:
        'Comprehensive digital marketing strategies to increase your online visibility and drive targeted traffic.',
      icon: <TrendingUp sx={{ fontSize: 34 }} />,
      startingPrice: 999,
    },
    {
      title: 'Social Media Management',
      description:
        'Engage your audience and grow your brand presence across all major social platforms.',
      icon: <People sx={{ fontSize: 34 }} />,
      startingPrice: 799,
    },
    {
      title: 'E-Commerce Solutions',
      description:
        'End-to-end e-commerce development to help you sell products and services online effectively.',
      icon: <ShoppingCart sx={{ fontSize: 34 }} />,
      startingPrice: 2499,
    },
    {
      title: 'SEO Optimization',
      description:
        'Search engine optimization services to improve your website rankings and organic traffic.',
      icon: <Search sx={{ fontSize: 34 }} />,
      startingPrice: 699,
    },
  ];

  return (
    <Container sx={{ py: 8 }}>
      {/* Heading */}
      <Typography
        variant="h2"
        align="center"
        gutterBottom
        sx={{ fontWeight: 'bold' }}
      >
        Our Services
      </Typography>
      <Typography
        variant="h6"
        align="center"
        color="textSecondary"
        sx={{ mb: 8 }}
      >
        Comprehensive digital solutions to elevate your business
      </Typography>

      {/* Services Flexbox */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          justifyContent: 'center',
        }}
      >
        {services.map((service, index) => (
          <Card
            key={index}
            sx={{
              flex: '1 1 calc(50% - 32px)', // 2 cards per row
              maxWidth: '500px',
              textAlign: 'center',
              borderRadius: 3,
              boxShadow: 3,
              transition: '0.3s',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
            }}
          >
            <Box sx={{ p: 4 }}>
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  mb: 3,
                  width: 70,
                  height: 70,
                  mx: 'auto',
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
                  sx={{ mb: 2 }}
                >
                  {service.description}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Starting from ${service.startingPrice}
                </Typography>
              </CardContent>
            </Box>
          </Card>
        ))}
      </Box>

      {/* CTA */}
      <Box sx={{ textAlign: 'center', mt: 10 }}>
        <Typography variant="h5" gutterBottom>
          Ready to get started?
        </Typography>
        <Button variant="contained" color="primary" size="large" sx={{ mt: 2 }}>
          Request a Quote
        </Button>
      </Box>
    </Container>
  );
};

export default Services;
