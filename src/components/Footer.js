import React from 'react';
import { Box, Stack, Typography, Link as MuiLink, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import Logo from '../assets/images/logo-2.png';

const Footer = () => (
  <Box 
    mt="100px" 
    sx={{
      background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.05) 0%, rgba(79, 172, 254, 0.05) 100%)',
      borderTop: '1px solid rgba(22, 103, 224, 0.1)',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #1667e0, #4facfe, #00f2fe)',
      },
    }}
  >
    <Box
      sx={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(22, 103, 224, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '-150px',
        right: '-150px',
        filter: 'blur(60px)',
      }}
    />
    
    <Stack 
      gap="40px" 
      sx={{ 
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }} 
      flexWrap="wrap" 
      px="40px" 
      pt="60px"
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <img 
          src={Logo} 
          alt="logo" 
          style={{ 
            width: '100px', 
            height: '80px',
            filter: 'drop-shadow(0 4px 8px rgba(22, 103, 224, 0.2))',
          }} 
        />
        <FitnessCenterIcon sx={{ color: '#1667e0', fontSize: 40 }} />
      </Box>
      
      <Typography 
        sx={{
          background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 700, 
          fontSize: { lg: '28px', xs: '24px' },
          textAlign: 'center',
        }}
      >
        AAE - All About Exercises
      </Typography>
      
      <Typography 
        sx={{ 
          fontSize: { lg: '16px', xs: '14px' },
          color: '#666',
          textAlign: 'center',
          maxWidth: '600px',
        }}
      >
        Your ultimate destination for fitness exercises. Discover, learn, and achieve your fitness goals with our comprehensive exercise database.
      </Typography>
      
      <Stack direction="row" gap={2} sx={{ mt: 2 }}>
        <IconButton
          sx={{
            color: '#1667e0',
            background: 'rgba(22, 103, 224, 0.1)',
            '&:hover': {
              background: 'rgba(22, 103, 224, 0.2)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <FacebookIcon />
        </IconButton>
        <IconButton
          sx={{
            color: '#1667e0',
            background: 'rgba(22, 103, 224, 0.1)',
            '&:hover': {
              background: 'rgba(22, 103, 224, 0.2)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <TwitterIcon />
        </IconButton>
        <IconButton
          sx={{
            color: '#1667e0',
            background: 'rgba(22, 103, 224, 0.1)',
            '&:hover': {
              background: 'rgba(22, 103, 224, 0.2)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <InstagramIcon />
        </IconButton>
        <IconButton
          sx={{
            color: '#1667e0',
            background: 'rgba(22, 103, 224, 0.1)',
            '&:hover': {
              background: 'rgba(22, 103, 224, 0.2)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <LinkedInIcon />
        </IconButton>
      </Stack>
      
      <Stack 
        direction={{ xs: 'column', md: 'row' }} 
        gap={3}
        sx={{ mt: 2 }}
      >
        <MuiLink
          component={Link}
          to="/"
          sx={{
            color: '#666',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'color 0.3s ease',
            '&:hover': {
              color: '#1667e0',
            },
          }}
        >
          Home
        </MuiLink>
        <MuiLink
          href="#exercises"
          sx={{
            color: '#666',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'color 0.3s ease',
            '&:hover': {
              color: '#1667e0',
            },
          }}
        >
          Exercises
        </MuiLink>
        <MuiLink
          href="#"
          sx={{
            color: '#666',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'color 0.3s ease',
            '&:hover': {
              color: '#1667e0',
            },
          }}
        >
          About
        </MuiLink>
        <MuiLink
          href="#"
          sx={{
            color: '#666',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'color 0.3s ease',
            '&:hover': {
              color: '#1667e0',
            },
          }}
        >
          Contact
        </MuiLink>
      </Stack>
    </Stack>
    
    <Box
      sx={{
        borderTop: '1px solid rgba(22, 103, 224, 0.1)',
        mt: 4,
        pt: 3,
        pb: 4,
      }}
    >
      <Typography 
        sx={{ 
          fontSize: { lg: '14px', xs: '12px' },
          color: '#999',
          textAlign: 'center',
        }}
      >
        © {new Date().getFullYear()} AAE - All About Exercises. All rights reserved.
      </Typography>
    </Box>
  </Box>
);

export default Footer;
