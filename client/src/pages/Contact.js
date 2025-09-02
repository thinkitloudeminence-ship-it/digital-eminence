import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
  Paper,
  IconButton,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Place,
  Phone,
  Email,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
} from '@mui/icons-material';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you soon!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh',
      py: 4
    }}>
      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* Header Section */}
        <Box textAlign="center" mb={8}>
          <Typography 
            variant={isMobile ? "h3" : "h2"} 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 2
            }}
          >
            Contact Us
          </Typography>
          <Typography 
            variant={isMobile ? "body1" : "h6"} 
            color="textSecondary" 
            sx={{ 
              maxWidth: 700, 
              mx: 'auto', 
              lineHeight: 1.6,
              px: isMobile ? 2 : 0
            }}
          >
            We'd love to hear from you. Get in touch with us and let's start a conversation!
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {/* Contact Form Section - Increased width */}
          <Grid item xs={12} lg={8} xl={7}>
            <Paper 
              elevation={8} 
              sx={{ 
                p: { xs: 3, md: 5 }, 
                borderRadius: 4,
                background: 'white',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                width: '100%'
              }}
            >
              <Typography variant={isMobile ? "h5" : "h4"} gutterBottom sx={{ fontWeight: '600', mb: 4, color: '#2c3e50' }}>
                Send us a message
              </Typography>
              
              <form onSubmit={handleSubmit}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
                  <TextField
                    required
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '1.05rem'
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1.05rem'
                      }
                    }}
                    size={isSmallScreen ? "small" : "medium"}
                  />
                  <TextField
                    required
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '1.05rem'
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1.05rem'
                      }
                    }}
                    size={isSmallScreen ? "small" : "medium"}
                  />
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '1.05rem'
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1.05rem'
                      }
                    }}
                    size={isSmallScreen ? "small" : "medium"}
                  />
                  <TextField
                    required
                    fullWidth
                    multiline
                    rows={5}
                    label="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '1.05rem'
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '1.05rem'
                      }
                    }}
                    size={isSmallScreen ? "small" : "medium"}
                  />
                  <Button 
                    type="submit" 
                    variant="contained" 
                    size="large"
                    sx={{
                      py: 1.8,
                      px: 5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
                      boxShadow: '0 4px 15px rgba(33, 150, 243, 0.4)',
                      '&:hover': {
                        boxShadow: '0 6px 20px rgba(33, 150, 243, 0.6)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                      alignSelf: 'flex-start',
                      mt: 1
                    }}
                  >
                    Send Message
                  </Button>
                </Box>
              </form>
            </Paper>
          </Grid>
          
          {/* Contact Information Section */}
          <Grid item xs={12} lg={4} xl={3}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column',
              gap: 4,
              height: '100%',
            }}>
              <Card 
                sx={{ 
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  boxShadow: '0 15px 35px rgba(118, 75, 162, 0.3)',
                  minHeight: 300
                }}
              >
                <CardContent sx={{ p: 4, height: '100%' }}>
                  <Typography variant="h4" gutterBottom sx={{ fontWeight: '600', mb: 3, fontSize: isMobile ? '1.8rem' : '2.125rem' }}>
                    Get in Touch
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Place sx={{ mr: 2, mt: 0.5, fontSize: '28px' }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: '600', fontSize: isMobile ? '1.1rem' : '1.25rem' }}>Address</Typography>
                        <Typography variant="body1" sx={{ fontSize: isMobile ? '0.95rem' : '1rem' }}>
                          123 Digital Avenue, Tech City, TC 54321
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Phone sx={{ mr: 2, mt: 0.5, fontSize: '28px' }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: '600', fontSize: isMobile ? '1.1rem' : '1.25rem' }}>Phone</Typography>
                        <Typography variant="body1" sx={{ fontSize: isMobile ? '0.95rem' : '1rem' }}>
                          +1 (555) 123-4567
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Email sx={{ mr: 2, mt: 0.5, fontSize: '28px' }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: '600', fontSize: isMobile ? '1.1rem' : '1.25rem' }}>Email</Typography>
                        <Typography variant="body1" sx={{ fontSize: isMobile ? '0.95rem' : '1rem' }}>
                          info@digitaleminence.com
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              {/* Social Media Section */}
              <Paper sx={{ 
                p: 4, 
                borderRadius: 3, 
                background: 'white', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 250
              }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: '600', mb: 3, color: '#2c3e50', fontSize: isMobile ? '1.5rem' : '1.75rem' }}>
                  Follow Us
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mb: 4, flexWrap: 'wrap' }}>
                  <IconButton 
                    sx={{ 
                      background: 'linear-gradient(45deg, #3b5998 30%, #4c70ba 90%)', 
                      color: 'white',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: 3 },
                      width: 54,
                      height: 54
                    }}
                  >
                    <Facebook fontSize={isSmallScreen ? "small" : "medium"} />
                  </IconButton>
                  <IconButton 
                    sx={{ 
                      background: 'linear-gradient(45deg, #1da1f2 30%, #4fc4f7 90%)', 
                      color: 'white',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: 3 },
                      width: 54,
                      height: 54
                    }}
                  >
                    <Twitter fontSize={isSmallScreen ? "small" : "medium"} />
                  </IconButton>
                  <IconButton 
                    sx={{ 
                      background: 'linear-gradient(45deg, #e4405f 30%, #fc8dac 90%)', 
                      color: 'white',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: 3 },
                      width: 54,
                      height: 54
                    }}
                  >
                    <Instagram fontSize={isSmallScreen ? "small" : "medium"} />
                  </IconButton>
                  <IconButton 
                    sx={{ 
                      background: 'linear-gradient(45deg, #0077b5 30%, #00a0dc 90%)', 
                      color: 'white',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: 3 },
                      width: 54,
                      height: 54
                    }}
                  >
                    <LinkedIn fontSize={isSmallScreen ? "small" : "medium"} />
                  </IconButton>
                </Box>
                
                <Typography variant="body2" color="textSecondary" sx={{ 
                  textAlign: 'center', 
                  fontStyle: 'italic',
                  fontSize: isMobile ? '0.8rem' : '0.9rem'
                }}>
                  Our business hours are Monday-Friday, 9:00 AM - 5:00 PM EST.
                  We typically respond to all inquiries within 24 hours.
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
      
      {/* Map Section */}
      <Box sx={{ width: '100%', height: 450, mt: 8 }}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.621465758523!2d-74.0059493486791!3d40.72551664252205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259eb7d463723%3A0x8b6686df4d2f56b2!2sTech%20Avenue!5e0!3m2!1sen!2sus!4v1633456325899!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(20%) contrast(1.1)' }} 
          allowFullScreen="" 
          loading="lazy"
          title="Digital Eminence Location"
        ></iframe>
      </Box>
    </Box>
  );
};

export default Contact;