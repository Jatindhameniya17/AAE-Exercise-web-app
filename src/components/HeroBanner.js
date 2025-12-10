import React from 'react';
import { Box, Stack, Typography, Button } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FavoriteIcon from '@mui/icons-material/Favorite';

import { getRandomHeroBanner } from '../utils/imageUrls';

const HeroBannerImage = getRandomHeroBanner();

const HeroBanner = () => {

  return (
    <Box 
      className="banner-box" 
      sx={{ 
        mt: { lg: '150px', xs: '70px' }, 
        ml: { sm: '50px' },
        position: 'relative',
        overflow: 'hidden',
      }} 
      p="20px"
    >
      {/* Animated background elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          top: '-200px',
          right: '-200px',
          zIndex: 0,
          animation: 'pulse 4s ease-in-out infinite',
        }}
      />
      
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Typography 
          color="#1667e0" 
          fontWeight="700" 
          fontSize="28px"
          sx={{
            background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
            animation: 'fadeInUp 0.8s ease',
          }}
        >
          AAE - All About Exercises
        </Typography>
        
        <Typography 
          fontWeight={900} 
          sx={{ 
            fontSize: { lg: '64px', xs: '48px' },
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1667e0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.2,
            animation: 'fadeInUp 1s ease 0.2s both',
          }} 
          mb="23px" 
          mt="20px"
        >
          Sweat, Smile <br />
          <span style={{ 
            background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            And Repeat
          </span>
        </Typography>
        
        <Typography 
          fontSize="22px" 
          lineHeight="35px"
          color="#666"
          mb={3}
          sx={{ animation: 'fadeInUp 1s ease 0.4s both' }}
        >
          Check out the most effective exercises personalized to you
        </Typography>

        {/* Feature highlights */}
        <Stack 
          direction="row" 
          gap={3} 
          mb={4}
          sx={{ 
            flexWrap: 'wrap',
            animation: 'fadeInUp 1s ease 0.6s both',
          }}
        >
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: '12px',
              background: 'rgba(22, 103, 224, 0.05)',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(22, 103, 224, 0.1)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Box
              sx={{
                p: 1,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
              }}
            >
              <FitnessCenterIcon sx={{ color: '#1667e0', fontSize: 28 }} />
            </Box>
            <Typography fontSize="16px" fontWeight={600} color="#1a1a2e">1000+ Exercises</Typography>
          </Box>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: '12px',
              background: 'rgba(22, 103, 224, 0.05)',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(22, 103, 224, 0.1)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Box
              sx={{
                p: 1,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
              }}
            >
              <TrendingUpIcon sx={{ color: '#1667e0', fontSize: 28 }} />
            </Box>
            <Typography fontSize="16px" fontWeight={600} color="#1a1a2e">Track Progress</Typography>
          </Box>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: '12px',
              background: 'rgba(22, 103, 224, 0.05)',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(22, 103, 224, 0.1)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Box
              sx={{
                p: 1,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
              }}
            >
              <FavoriteIcon sx={{ color: '#1667e0', fontSize: 28 }} />
            </Box>
            <Typography fontSize="16px" fontWeight={600} color="#1a1a2e">Personalized</Typography>
          </Box>
        </Stack>
        
        <Stack 
          direction="row" 
          gap={2}
          sx={{ animation: 'fadeInUp 1s ease 0.8s both' }}
        >
          <Button
            href="#exercises"
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
              color: 'white',
              padding: '16px 40px',
              fontSize: '18px',
              fontWeight: 600,
              borderRadius: '50px',
              textTransform: 'none',
              boxShadow: '0 8px 24px rgba(22, 103, 224, 0.3)',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, #1256c7 0%, #3d9de8 100%)',
                transform: 'translateY(-3px)',
                boxShadow: '0 12px 32px rgba(22, 103, 224, 0.4)',
              },
            }}
          >
            Explore Exercises
          </Button>
          <Button
            href="#exercises"
            variant="outlined"
            sx={{
              borderColor: '#1667e0',
              color: '#1667e0',
              padding: '16px 40px',
              fontSize: '18px',
              fontWeight: 600,
              borderRadius: '50px',
              textTransform: 'none',
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: '#4facfe',
                color: '#4facfe',
                background: 'rgba(22, 103, 224, 0.05)',
                transform: 'translateY(-3px)',
              },
            }}
          >
            Get Started
          </Button>
        </Stack>
        
        <Typography 
          fontWeight={600} 
          color="#1667e0" 
          sx={{ 
            opacity: '0.08', 
            display: { lg: 'block', xs: 'none' }, 
            fontSize: '250px',
            position: 'absolute',
            top: '50%',
            right: '10%',
            transform: 'translateY(-50%)',
            zIndex: 0,
            userSelect: 'none',
            pointerEvents: 'none',
            fontFamily: 'Arial, sans-serif',
            fontWeight: 900,
          }}
        >
          AAE
        </Typography>
      </Box>
      
      <Box
        sx={{
          position: 'absolute',
          right: { lg: '40px', xs: '0' },
          top: { lg: '0px', xs: 'auto' },
          bottom: { xs: '0' },
          width: { lg: '700px', md: '500px', xs: '100%' },
          height: { lg: '750px', md: '550px', xs: '300px' },
          marginTop: { lg: '-330px', xs: '0' },
          borderRadius: { lg: '0 0 0 20%', xs: '20px' },
          overflow: 'hidden',
          zIndex: 0,
          filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.15))',
          animation: 'float 6s ease-in-out infinite',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, transparent 50%)',
            zIndex: 1,
          },
        }}
      >
        <img 
          src={HeroBannerImage} 
          alt="hero-banner" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            borderRadius: 'inherit',
            imageRendering: 'high-quality',
          }}
          onLoad={(e) => {
            e.target.style.opacity = '1';
          }}
        />
      </Box>
      
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.5;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.7;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default HeroBanner;
