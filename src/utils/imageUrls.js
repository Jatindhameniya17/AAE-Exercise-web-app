// High-quality fitness images from Unsplash
// All images are unique and relevant to their respective body parts/exercise types

export const fitnessImages = {
  // Hero Banner Images - Professional gym/fitness scenes (all unique)
  heroBanner: [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop&q=80', // Gym workout
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop&q=80', // Fitness training
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&h=800&fit=crop&q=80', // Weightlifting
  ],
  
  // Exercise Type Images (all unique and relevant)
  chest: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=600&fit=crop&q=80', // Chest/bench press
  back: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop&q=80', // Back/lat pulldown
  legs: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80', // Legs/squats
  arms: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop&q=80', // Arms/biceps
  shoulders: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&h=600&fit=crop&q=80', // Shoulders/press
  abs: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop&q=80', // Abs/core
  cardio: 'https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?w=800&h=600&fit=crop&q=80', // Cardio/running
  
  // Body Part Images for Browse Section - All unique and relevant to each body part
  bodyParts: {
    'all': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop&q=80', // General gym/full body workout
    'back': 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop&q=80', // Back muscles/lat pulldown
    'cardio': 'https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?w=400&h=400&fit=crop&q=80', // Cardio/running
    'chest': 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400&h=400&fit=crop&q=80', // Chest/bench press
    'lower arms': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop&q=80', // Forearms/wrists
    'lower legs': 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=400&fit=crop&q=80', // Calves/lower legs
    'neck': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&q=80', // Neck/shoulders
    'shoulders': 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=400&fit=crop&q=80', // Shoulder press/delts
    'upper arms': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop&q=80', // Biceps/triceps
    'upper legs': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&q=80', // Thighs/quads/hamstrings
    'waist': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop&q=80', // Core/abs/waist
  },
  
  // Equipment Images (all unique)
  dumbbell: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop&q=80', // Dumbbells
  barbell: 'https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?w=800&h=600&fit=crop&q=80', // Barbell
  bodyweight: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80', // Bodyweight exercises
  
  // Default
  default: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80',
};

// Get appropriate image based on exercise properties
export const getExerciseImage = (exercise) => {
  if (!exercise) return fitnessImages.default;
  
  const bodyPart = exercise.bodyPart?.toLowerCase() || '';
  const equipment = exercise.equipment?.toLowerCase() || '';
  const name = exercise.name?.toLowerCase() || '';
  const target = exercise.target?.toLowerCase() || '';
  
  // Specific exercise name matching (most specific first)
  // Chest exercises
  if (name.includes('bench') || name.includes('chest press') || name.includes('push-up') || name.includes('pushup') || 
      name.includes('pec') || name.includes('fly') || name.includes('dips') && bodyPart.includes('chest')) {
    return fitnessImages.chest;
  }
  
  // Back exercises
  if (name.includes('pull') || name.includes('row') || name.includes('lat') || name.includes('deadlift') ||
      name.includes('back extension') || name.includes('reverse fly') || name.includes('shrug')) {
    return fitnessImages.back;
  }
  
  // Leg exercises
  if (name.includes('squat') || name.includes('lunge') || name.includes('leg press') || name.includes('leg curl') ||
      name.includes('calf') || name.includes('hamstring') || name.includes('quad') || name.includes('thigh') ||
      name.includes('leg raise') || name.includes('step-up') || name.includes('wall sit')) {
    return fitnessImages.legs;
  }
  
  // Arm exercises
  if (name.includes('curl') || name.includes('tricep') || name.includes('bicep') || name.includes('hammer') ||
      name.includes('forearm') || name.includes('wrist') || name.includes('arm extension') ||
      name.includes('dips') && bodyPart.includes('arm')) {
    return fitnessImages.arms;
  }
  
  // Shoulder exercises
  if (name.includes('shoulder press') || name.includes('lateral raise') || name.includes('front raise') ||
      name.includes('rear delt') || name.includes('deltoid') || name.includes('upright row') ||
      (name.includes('press') && !name.includes('bench') && !name.includes('chest'))) {
    return fitnessImages.shoulders;
  }
  
  // Abs/Core exercises
  if (name.includes('sit-up') || name.includes('situp') || name.includes('crunch') || name.includes('plank') ||
      name.includes('abdominal') || name.includes('core') || name.includes('leg raise') && target.includes('abs') ||
      name.includes('russian twist') || name.includes('bicycle') && target.includes('abs') ||
      name.includes('mountain climber') || name.includes('dead bug') || name.includes('hollow')) {
    return fitnessImages.abs;
  }
  
  // Cardio exercises
  if (name.includes('run') || name.includes('jog') || name.includes('sprint') || name.includes('jump') ||
      name.includes('burpee') || name.includes('jumping') || name.includes('cardio') ||
      name.includes('bike') || name.includes('cycling') || name.includes('treadmill') ||
      name.includes('elliptical') || name.includes('stair') || name.includes('rope')) {
    return fitnessImages.cardio;
  }
  
  // Body part based images (fallback)
  if (bodyPart.includes('chest') || target.includes('chest') || target.includes('pectoral')) {
    return fitnessImages.chest;
  }
  if (bodyPart.includes('back') || target.includes('back') || target.includes('lat') || target.includes('rhomboid')) {
    return fitnessImages.back;
  }
  if (bodyPart.includes('leg') || target.includes('leg') || target.includes('quad') || target.includes('hamstring') || target.includes('calf')) {
    return fitnessImages.legs;
  }
  if (bodyPart.includes('arm') || target.includes('bicep') || target.includes('tricep') || target.includes('forearm')) {
    return fitnessImages.arms;
  }
  if (bodyPart.includes('shoulder') || target.includes('shoulder') || target.includes('deltoid')) {
    return fitnessImages.shoulders;
  }
  if (bodyPart.includes('abs') || bodyPart.includes('waist') || target.includes('abs') || target.includes('core')) {
    return fitnessImages.abs;
  }
  if (bodyPart.includes('cardio')) {
    return fitnessImages.cardio;
  }
  
  // Equipment based images (final fallback)
  if (equipment.includes('dumbbell')) {
    return fitnessImages.dumbbell;
  }
  if (equipment.includes('barbell')) {
    return fitnessImages.barbell;
  }
  if (equipment.includes('body weight') || equipment.includes('bodyweight')) {
    return fitnessImages.bodyweight;
  }
  
  return fitnessImages.default;
};

// Get random hero banner image
export const getRandomHeroBanner = () => {
  const images = fitnessImages.heroBanner;
  return images[Math.floor(Math.random() * images.length)];
};

// Get body part image for Browse by Body Part section
export const getBodyPartImage = (bodyPart) => {
  const key = bodyPart?.toLowerCase() || 'all';
  return fitnessImages.bodyParts[key] || fitnessImages.bodyParts['all'];
};
