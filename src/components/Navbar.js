import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stack, Box, IconButton, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LogoImage from '../assets/images/logo-2.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkStyle = {
    textDecoration: 'none',
    color: '#3A1212',
    fontWeight: 600,
    fontSize: '18px',
    position: 'relative',
    padding: '8px 16px',
    transition: 'all 0.3s ease',
    borderRadius: '8px',
  };

  const activeLinkStyle = {
    ...navLinkStyle,
    color: '#1667e0',
    background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
  };

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: scrolled 
          ? 'rgba(255, 255, 255, 0.95)' 
          : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        boxShadow: scrolled 
          ? '0 4px 20px rgba(0, 0, 0, 0.1)' 
          : 'none',
        transition: 'all 0.3s ease',
        mb: { sm: '32px', xs: '20px' },
      }}
    >
      <Stack 
        direction="row" 
        justifyContent="space-between" 
        alignItems="center" 
        sx={{ 
          gap: { sm: '123px', xs: '40px' },
          px: { sm: '40px', xs: '20px' },
          py: { sm: '20px', xs: '15px' },
        }}
      >
        <Link 
          to="/"
          style={{ 
            display: 'flex', 
            alignItems: 'center',
            textDecoration: 'none',
            transition: 'transform 0.3s ease',
            gap: '12px',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <img 
            src={LogoImage} 
            alt="AAE Logo" 
            style={{ 
              width: '60px', 
              height: '60px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 12px rgba(22, 103, 224, 0.3))',
              transition: 'filter 0.3s ease',
            }} 
            onMouseEnter={(e) => e.target.style.filter = 'drop-shadow(0 6px 16px rgba(22, 103, 224, 0.4))'}
            onMouseLeave={(e) => e.target.style.filter = 'drop-shadow(0 4px 12px rgba(22, 103, 224, 0.3))'}
          />
          <Box
            sx={{
              display: { xs: 'none', sm: 'block' },
              fontWeight: 700,
              fontSize: '20px',
              background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            AAE
          </Box>
        </Link>

        {isMobile ? (
          <>
            <IconButton
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              sx={{ color: '#1667e0' }}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
            {mobileMenuOpen && (
              <Box
                sx={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: 'rgba(255, 255, 255, 0.98)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  py: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  px: 3,
                }}
              >
                <Link 
                  to="/" 
                  style={location.pathname === '/' ? activeLinkStyle : navLinkStyle}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <a 
                  href="#exercises" 
                  style={navLinkStyle}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Exercises
                </a>
              </Box>
            )}
          </>
        ) : (
          <Stack
            direction="row"
            gap="40px"
            fontSize="18px"
            alignItems="center"
          >
            <Link 
              to="/" 
              style={location.pathname === '/' ? activeLinkStyle : navLinkStyle}
              onMouseEnter={(e) => {
                if (location.pathname !== '/') {
                  e.currentTarget.style.color = '#1667e0';
                  e.currentTarget.style.background = 'rgba(22, 103, 224, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== '/') {
                  e.currentTarget.style.color = '#3A1212';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              Home
            </Link>
            <a 
              href="#exercises" 
              style={navLinkStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#1667e0';
                e.currentTarget.style.background = 'rgba(22, 103, 224, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#3A1212';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              Exercises
            </a>
          </Stack>
        )}
      </Stack>
    </Box>
  );
};

export default Navbar;
