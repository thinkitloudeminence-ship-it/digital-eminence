import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box,
  Menu,
  MenuItem,
  Collapse
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Home', path: '/' },
    { text: 'About Us', path: '/about' },
    { text: 'Blog', path: '/blog' },
    { text: 'Contact Us', path: '/contact' },
  ];

  const serviceItems = [
    { text: "Search Engine Optimization", path: "/services/seo" },
    { text: "Social Media Marketing", path: "/services/social-media" },
    { text: "Graphics Design", path: "/services/graphics-design" },
    { text: "Web Development", path: "/services/web-development" },
    { text: "Email Marketing", path: "/services/email-marketing" },
    { text: "Google Ads", path: "/services/google-ads" },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleServicesClick = () => {
    navigate('/services');
  };

  const handleMobileServicesClick = () => {
    setServicesOpen(!servicesOpen);
  };

  const drawer = (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        enriseskilltech
      </Typography>
      <List>
        {/* Normal Menu Items */}
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text} 
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
          >
            <ListItemText primary={item.text} />
          </ListItem>
        ))}

        {/* Services with expandable sub-items */}
        <ListItem button onClick={handleMobileServicesClick}>
          <ListItemText primary="Services" />
          {servicesOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={servicesOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem 
              button 
              sx={{ pl: 4 }} 
              onClick={() => {
                navigate('/services');
                setMobileOpen(false);
              }}
            >
              <ListItemText primary="All Services" />
            </ListItem>
            {serviceItems.map((service) => (
              <ListItem
                button
                key={service.text}
                sx={{ pl: 4 }}
                onClick={() => {
                  navigate(service.path);
                  setMobileOpen(false);
                }}
              >
                <ListItemText primary={service.text} />
              </ListItem>
            ))}
          </List>
        </Collapse>

        {/* CTA Button */}
        <ListItem>
          <Button 
            variant="contained" 
            color="primary" 
            fullWidth
            onClick={() => {
              // Add your quote functionality here
              setMobileOpen(false);
            }}
          >
            Get a Quote
          </Button>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={2}
      sx={{ top: 0, zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold", color: "primary.main", cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          enriseskilltech
        </Typography>

        {isMobile ? (
          <>
            {/* Mobile Menu */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              variant="temporary"
              anchor="right"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true,
              }}
              sx={{
                '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
              }}
            >
              {drawer}
            </Drawer>
          </>
        ) : (
          <>
            {/* Desktop Menu */}
            <Box sx={{ display: "flex", flexGrow: 1, justifyContent: "center" }}>
              <Button color="inherit" onClick={() => navigate("/")}>Home</Button>
              
              {/* Services Button with Hover Menu */}
              <Box
                sx={{ position: 'relative' }}
              >
                <Button
                  color="inherit"
                  endIcon={<ArrowDropDownIcon />}
                  onClick={handleServicesClick}
                  onMouseEnter={handleMenuOpen}
                >
                  Services
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  MenuListProps={{
                    onMouseLeave: handleMenuClose,
                  }}
                  sx={{
                    pointerEvents: 'auto',
                    mt: 1,
                  }}
                >
                  <MenuItem onClick={handleServicesClick}>
                    All Services
                  </MenuItem>
                  {serviceItems.map((service) => (
                    <MenuItem
                      key={service.text}
                      onClick={() => {
                        navigate(service.path);
                        handleMenuClose();
                      }}
                    >
                      {service.text}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
              
              <Button color="inherit" onClick={() => navigate("/about")}>About Us</Button>
              <Button color="inherit" onClick={() => navigate("/blog")}>Blog</Button>
              <Button color="inherit" onClick={() => navigate("/contact")}>Contact Us</Button>
            </Box>
            <Button variant="contained" color="primary">
              Get a Quote
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;