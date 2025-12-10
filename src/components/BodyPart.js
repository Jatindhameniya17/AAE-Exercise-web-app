import React, { useState } from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { getBodyPartImage } from '../utils/imageUrls';

const BodyPart = ({ item, setBodyPart, bodyPart }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isActive = bodyPart === item;
  const bodyPartImage = getBodyPartImage(item);

  return (
    <Box
      onClick={() => {
        setBodyPart(item);
        window.scrollTo({ top: 1800, left: 100, behavior: 'smooth' });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        background: isActive 
          ? 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)'
          : '#fff',
        borderTop: isActive ? '4px solid #1667e0' : '4px solid transparent',
        borderBottomLeftRadius: '20px',
        width: '270px',
        height: '282px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: isActive || isHovered
          ? '0 8px 24px rgba(22, 103, 224, 0.2)'
          : '0 4px 12px rgba(0, 0, 0, 0.08)',
        transform: isHovered ? 'translateY(-8px) scale(1.03)' : 'translateY(0) scale(1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: isActive || isHovered
            ? 'linear-gradient(90deg, #1667e0, #4facfe, #00f2fe)'
            : 'transparent',
          transition: 'all 0.3s ease',
        },
      }}
    >
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          height: '100%',
          gap: '20px',
          p: 2,
        }}
      >
        <Box
          sx={{
            width: '200px',
            height: '200px',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
            border: isActive || isHovered ? '3px solid #1667e0' : '3px solid transparent',
            transition: 'all 0.3s ease',
            transform: isHovered ? 'scale(1.05) rotate(1deg)' : 'scale(1) rotate(0deg)',
            boxShadow: isActive || isHovered
              ? '0 8px 24px rgba(22, 103, 224, 0.3)'
              : '0 4px 12px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: isActive || isHovered
                ? 'linear-gradient(135deg, rgba(22, 103, 224, 0.15) 0%, rgba(79, 172, 254, 0.15) 100%)'
                : 'linear-gradient(135deg, rgba(0, 0, 0, 0.08) 0%, transparent 100%)',
              transition: 'background 0.3s ease',
              zIndex: 1,
            },
          }}
        >
          <img 
            src={bodyPartImage} 
            alt={item} 
            style={{ 
              width: '100%', 
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'transform 0.3s ease',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
              imageRendering: 'high-quality',
            }}
            onLoad={(e) => {
              e.target.style.opacity = '1';
            }}
          />
        </Box>
        <Typography 
          fontSize="22px" 
          fontWeight="700" 
          color={isActive ? '#1667e0' : '#3A1212'}
          textTransform="capitalize"
          sx={{
            transition: 'color 0.3s ease',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {item}
        </Typography>
      </Stack>
    </Box>
  );
};

export default BodyPart;
