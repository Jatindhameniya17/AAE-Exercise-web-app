import React from 'react';
import { Typography, Box, Stack } from '@mui/material';
import Loader from './Loader';

const ExerciseVideos = ({ exerciseVideos = [], name = "" }) => {
  // If still loading OR API failed → show loader instead of crashing
  if (!exerciseVideos || exerciseVideos.length === 0) return <Loader />;

  return (
    <Box sx={{ marginTop: { lg: '100px', xs: '40px' } }} p="20px">
      <Typography 
        sx={{ 
          fontSize: { lg: '44px', xs: '28px' },
          background: 'linear-gradient(135deg, #1a1a2e 0%, #1667e0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }} 
        fontWeight={800} 
        mb="40px"
      >
        Watch <span style={{ textTransform: 'capitalize' }}>{name}</span> exercise videos
      </Typography>

      <Stack
        sx={{ 
          flexDirection: { lg: 'row' }, 
          gap: { lg: '40px', xs: '30px' },
        }}
        justifyContent="flex-start"
        flexWrap="wrap"
        alignItems="stretch"
      >
        {exerciseVideos.slice(0, 3).map((item, index) => {
          const video = item?.video;

          if (!video) return null;

          return (
            <a
              key={video.videoId || index}
              className="exercise-video"
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noreferrer"
              style={{
                textDecoration: 'none',
                background: '#fff',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(22, 103, 224, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
              }}
            >
              <img
                style={{ 
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderTopLeftRadius: '16px',
                  borderTopRightRadius: '16px',
                }}
                src={video?.thumbnails?.[0]?.url}
                alt={video?.title}
              />

              <Box sx={{ p: 2 }}>
                <Typography 
                  sx={{ 
                    fontSize: { lg: '20px', xs: '16px' },
                    fontWeight: 700,
                    color: '#1a1a2e',
                    mb: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {video?.title}
                </Typography>

                <Typography 
                  sx={{
                    fontSize: '14px',
                    color: '#666',
                    fontWeight: 500,
                  }}
                >
                  {video?.channelName}
                </Typography>
              </Box>
            </a>
          );
        })}
      </Stack>
    </Box>
  );
};

export default ExerciseVideos;
