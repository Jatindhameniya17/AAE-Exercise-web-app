import React from 'react';
import { Typography, Stack, Button, Box } from '@mui/material';
import { getExerciseImage } from '../utils/imageUrls';

import BodyPartImage from '../assets/icons/body-part.png';
import TargetImage from '../assets/icons/target.png';
import EquipmentImage from '../assets/icons/equipment.png';

const Detail = ({ exerciseDetail = {} }) => {
  const { bodyPart, gifUrl, name, target, equipment } = exerciseDetail;
  const fallbackImage = getExerciseImage(exerciseDetail);

  const extraDetail = [
    { id: 1, icon: BodyPartImage, name: bodyPart || "unknown" },
    { id: 2, icon: TargetImage, name: target || "unknown" },
    { id: 3, icon: EquipmentImage, name: equipment || "unknown" },
  ];

  return (
    <Stack 
      gap="60px" 
      sx={{ 
        flexDirection: { lg: 'row' }, 
        p: { lg: '40px', xs: '20px' }, 
        alignItems: 'center',
        mt: { lg: '40px', xs: '20px' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-30px',
            left: '-30px',
            right: '30px',
            bottom: '30px',
            background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.15) 0%, rgba(79, 172, 254, 0.15) 100%)',
            borderRadius: '30px',
            zIndex: -1,
            filter: 'blur(30px)',
            animation: 'pulse 3s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '-10px',
            left: '-10px',
            right: '-10px',
            bottom: '-10px',
            background: 'linear-gradient(135deg, #1667e0, #4facfe, #00f2fe)',
            borderRadius: '25px',
            zIndex: -2,
            opacity: 0.1,
            filter: 'blur(15px)',
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(22, 103, 224, 0.2)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            '&:hover': {
              transform: 'scale(1.02)',
              boxShadow: '0 25px 70px rgba(22, 103, 224, 0.3)',
            },
          }}
        >
          <img
            src={gifUrl || fallbackImage}
            alt={name}
            loading="lazy"
            className="detail-image"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              imageRendering: 'high-quality',
            }}
            onError={(e) => { 
              if (e.target.src !== fallbackImage) {
                e.target.onerror = null; 
                e.target.src = fallbackImage; 
              } else {
                e.target.src = BodyPartImage;
              }
            }}
            onLoad={(e) => {
              e.target.style.opacity = '1';
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.05) 100%)',
              pointerEvents: 'none',
            }}
          />
        </Box>
      </Box>

      <Stack sx={{ gap: { lg: '35px', xs: '20px' }, flex: 1 }}>
        <Typography 
          sx={{ 
            fontSize: { lg: '64px', xs: '36px' },
            background: 'linear-gradient(135deg, #1a1a2e 0%, #1667e0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }} 
          fontWeight={800} 
          textTransform="capitalize"
        >
          {name}
        </Typography>

        <Typography 
          sx={{ 
            fontSize: { lg: '20px', xs: '16px' },
            color: '#666',
            lineHeight: 1.6,
          }}
        >
          Exercises keep you strong. <span style={{ textTransform: 'capitalize', fontWeight: 600, color: '#1667e0' }}>{name}</span>{" "}
          is one of the best exercises to target your <span style={{ fontWeight: 600, color: '#1667e0' }}>{target}</span>.
        </Typography>

        {extraDetail.map((item, idx) => (
          <Stack 
            key={item.id} 
            direction="row" 
            gap="24px" 
            alignItems="center"
            sx={{
              p: 2,
              borderRadius: '16px',
              background: 'rgba(255, 255, 255, 0.8)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateX(8px)',
                boxShadow: '0 6px 20px rgba(22, 103, 224, 0.15)',
              },
            }}
          >
            <Button 
              sx={{ 
                background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
                borderRadius: '50%', 
                width: '100px', 
                height: '100px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)',
                  transform: 'scale(1.1) rotate(5deg)',
                },
              }}
            >
              <img
                src={item.icon}
                alt={item.name}
                style={{ width: '50px', height: '50px' }}
                onError={(e) => (e.target.src = "https://via.placeholder.com/50?text=?")}
              />
            </Button>

            <Typography 
              textTransform="capitalize" 
              sx={{ 
                fontSize: { lg: '24px', xs: '18px' },
                fontWeight: 600,
                color: '#1a1a2e',
              }}
            >
              {item.name}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};

export default Detail;
