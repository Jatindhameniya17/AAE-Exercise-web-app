import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Stack, Typography, Box } from '@mui/material';
import { getExerciseImage } from '../utils/imageUrls';

// Import all icons and images you want to use for exercises
import BodyPartIcon from '../assets/icons/body-part.png';
import EquipmentIcon from '../assets/icons/equipment.png';
import GymIcon from '../assets/icons/gym.png';
import Gym2Icon from '../assets/icons/gym-2.png';
import TargetIcon from '../assets/icons/target.png';
import AllIcon from '../assets/icons/all.jpg';
import LeftArrowIcon from '../assets/icons/left-arrow.png';
import RightArrowIcon from '../assets/icons/right-arrow.png';
import BannerImg from '../assets/images/banner-2.jpg';
import BannerImg2 from '../assets/images/banner.png';
import BannerImg3 from '../assets/images/banner2.jpg';
import Logo1 from '../assets/images/Logo-1.png';
import Logo2 from '../assets/images/logo-2.png';
import Logo from '../assets/images/Logo.png';

// Map body part, equipment, and target to relevant icons
const bodyPartIconMap = {
  'abs': Gym2Icon,
  'chest': EquipmentIcon,
  'back': GymIcon,
  'shoulders': BodyPartIcon,
  'legs': BodyPartIcon,
  'arms': TargetIcon,
  'cardio': GymIcon,
  'lower back': GymIcon,
  'upper legs': BodyPartIcon,
  'upper arms': TargetIcon,
  'waist': Gym2Icon,
  'neck': BodyPartIcon,
  'glutes': BodyPartIcon,
  'calves': BodyPartIcon,
  'forearms': TargetIcon,
  'default': AllIcon,
};

const equipmentIconMap = {
  'barbell': EquipmentIcon,
  'dumbbell': EquipmentIcon,
  'cable': EquipmentIcon,
  'body weight': Gym2Icon,
  'machine': EquipmentIcon,
  'band': EquipmentIcon,
  'medicine ball': EquipmentIcon,
  'kettlebell': EquipmentIcon,
  'default': AllIcon,
};

const targetIconMap = {
  'abs': Gym2Icon,
  'chest': EquipmentIcon,
  'back': GymIcon,
  'shoulders': BodyPartIcon,
  'legs': BodyPartIcon,
  'arms': TargetIcon,
  'cardio': GymIcon,
  'default': AllIcon,
};

const getImageByName = (exercise) => {
  // Get high-quality fitness image based on exercise type
  return getExerciseImage(exercise);
};

const ExerciseCard = ({ exercise }) => {
  const fallbackImg = getImageByName(exercise);
  // Prioritize API GIF, fallback to high-quality fitness image
  const imgSrc = exercise.gifUrl || fallbackImg;
  const [isHovered, setIsHovered] = React.useState(false);
  const [imgError, setImgError] = React.useState(false);

  return (
    <Link 
      className="exercise-card" 
      to={`/exercise/${exercise.id}`} 
      style={{ textDecoration: 'none' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box
        sx={{
          boxShadow: isHovered 
            ? '0 12px 40px rgba(22, 103, 224, 0.25)' 
            : '0 4px 24px rgba(22, 103, 224, 0.12)',
          borderRadius: 3,
          overflow: 'hidden',
          background: '#fff',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          margin: '12px 0',
          transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #1667e0, #4facfe, #00f2fe)',
            transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: 'transform 0.4s ease',
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            height: 300,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(22, 103, 224, 0.05) 0%, rgba(79, 172, 254, 0.05) 100%)',
              zIndex: 1,
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.4s ease',
            },
          }}
        >
          <img
            src={imgError ? fallbackImg : imgSrc}
            alt={exercise.name}
            loading="lazy"
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isHovered ? 'scale(1.1) rotate(0.5deg)' : 'scale(1) rotate(0deg)',
              filter: isHovered ? 'brightness(1.05) contrast(1.05) saturate(1.1)' : 'brightness(1) contrast(1) saturate(1)',
              imageRendering: 'high-quality',
            }}
            onError={() => {
              if (!imgError) {
                setImgError(true);
              }
            }}
            onLoad={(e) => {
              // Ensure image loads properly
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
              background: isHovered 
                ? 'linear-gradient(to bottom, transparent 0%, rgba(22, 103, 224, 0.15) 50%, rgba(22, 103, 224, 0.25) 100%)'
                : 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.1) 100%)',
              transition: 'background 0.4s ease',
              zIndex: 2,
            }}
          />
          {isHovered && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 16,
                left: 16,
                right: 16,
                zIndex: 3,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                p: 1.5,
                animation: 'fadeInUp 0.3s ease',
              }}
            >
              <Typography
                sx={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#1667e0',
                  textAlign: 'center',
                }}
              >
                Click to view details →
              </Typography>
            </Box>
          )}
        </Box>
        
        <Stack 
          direction="row" 
          sx={{ 
            p: 2, 
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Button 
            sx={{ 
              color: '#fff', 
              background: 'linear-gradient(135deg, #1667e0 0%, #4facfe 100%)',
              fontSize: '12px', 
              borderRadius: '20px', 
              textTransform: 'capitalize', 
              boxShadow: '0 4px 12px rgba(22, 103, 224, 0.3)',
              px: 2,
              py: 0.5,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, #1256c7 0%, #3d9de8 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 16px rgba(22, 103, 224, 0.4)',
              },
            }}
          >
            {exercise.bodyPart}
          </Button>
          <Button 
            sx={{ 
              color: '#fff', 
              background: 'linear-gradient(135deg, #FCC757 0%, #FFD93D 100%)',
              fontSize: '12px', 
              borderRadius: '20px', 
              textTransform: 'capitalize', 
              boxShadow: '0 4px 12px rgba(252, 199, 87, 0.3)',
              px: 2,
              py: 0.5,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, #E6B84A 0%, #E8C84A 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 16px rgba(252, 199, 87, 0.4)',
              },
            }}
          >
            {exercise.target}
          </Button>
        </Stack>
        
        <Typography 
          color="#1a1a2e" 
          fontWeight="700" 
          sx={{ 
            fontSize: { lg: '22px', xs: '18px' }, 
            px: 2, 
            pb: 2.5,
            lineHeight: 1.3,
          }} 
          mt="8px" 
          textTransform="capitalize"
        >
          {exercise.name}
        </Typography>
      </Box>
    </Link>
  );
};

export default ExerciseCard;
