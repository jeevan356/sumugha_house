import { Image, Category } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'all', label: 'All' },
  { id: 'exterior', name: 'exterior', label: 'Exterior' },
  { id: 'living-room', name: 'living-room', label: 'Living Room' },
  { id: 'kitchen', name: 'kitchen', label: 'Kitchen' },
  { id: 'dining', name: 'dining', label: 'Dining' },
  { id: 'foyer', name: 'foyer', label: 'Foyer' },
  { id: 'pooja-room', name: 'pooja-room', label: 'Pooja Room' },
  { id: 'ground-bedroom', name: 'ground-bedroom', label: 'Ground Floor Bedroom' },
  { id: 'first-lobby', name: 'first-lobby', label: '1st Floor Lobby & Staircase' },
  { id: 'first-bedroom1', name: 'first-bedroom1', label: '1st Floor 1st Bedroom' },
  { id: 'first-bedroom2', name: 'first-bedroom2', label: '1st Floor 2nd Bedroom' },
  { id: 'mezzanine-bedroom', name: 'mezzanine-bedroom', label: 'Mezzanine Floor Bedroom' }
];

export const galleryImages: Image[] = [
  // Exterior
  { id: '1', src: '/e/e (1).jpg', alt: 'House Exterior Front View', category: 'exterior', title: 'Exterior' },
  { id: '2', src: '/e/e (2).jpg', alt: 'House Exterior Side View', category: 'exterior', title: 'Exterior' },
  { id: '4', src: '/e/e (3).jpg', alt: 'House Garden Area', category: 'exterior', title: 'Exterior' },
  { id: '5', src: '/e/e (4).jpg', alt: 'House full area', category: 'exterior', title: 'Exterior' },
  { id: '6', src: '/e/e (5).jpg', alt: 'House half side view', category: 'exterior', title: 'Exterior' },
  { id: '7', src: '/e/e (6).jpg', alt: 'house Garden site', category: 'exterior', title: 'Exterior' },
   
  // Living Room
  { id: '8', src: '/l/l (1).jpg', alt: 'Spacious Living Room', category: 'living-room', title: 'Living Room' },
  { id: '9', src: '/l/l (2).jpg', alt: 'Living Room Seating Area', category: 'living-room', title: 'Living Room' },
  { id: '10', src: '/l/l (3).jpg', alt: 'Living Room Entertainment Area', category: 'living-room', title: 'Living Room' },
  
  // Kitchen
  { id: '11', src: '/k/k (1).jpeg', alt: 'Modern Kitchen', category: 'kitchen', title: 'Kitchen' },
  { id: '12', src: '/k/k (2).jpg', alt: 'Kitchen Counter and Cabinets', category: 'kitchen', title: 'Kitchen' },
  { id: '13', src: '/k/k (1).jpg', alt: 'Kitchen Island', category: 'kitchen', title: 'Kitchen' },
  
  // Dining
  { id: '14', src: '/d/d (1).jpg', alt: 'Elegant Dining Room', category: 'dining', title: 'Dining' },
  { id: '15', src: '/d/d (2).jpg', alt: 'Dining Table Setup', category: 'dining', title: 'Dining' },
  { id: '16', src: '/d/d (3).jpg', alt: 'Dining Table', category: 'dining', title: 'Dining' },
  { id: '17', src: '/d/d (4).jpg', alt: 'Dining Setup', category: 'dining', title: 'Dining' },
  
  // Foyer
  { id: '18', src: '/f/f (1).jpg', alt: 'Grand Foyer Entrance', category: 'foyer', title: 'Foyer' },
  { id: '19', src: '/f/f (2).jpg', alt: 'Foyer Table', category: 'foyer', title: 'Foyer' },
  { id: '20', src: '/f/f (3).jpg', alt: 'Console Table', category: 'foyer', title: 'Foyer' },
  { id: '21', src: '/f/f (4).jpg', alt: 'Table', category: 'foyer', title: 'Foyer' },
  { id: '22', src: '/f/f (5).jpg', alt: 'Foyer entrance', category: 'foyer', title: 'Foyer' },
  
  // Pooja Room
  { id: '23', src: '/pr/pr (1).jpeg', alt: 'Sacred Pooja Room', category: 'pooja-room', title: 'Pooja Room' },
  { id: '24', src: '/pr/pr (2).jpeg', alt: 'Pooja Room Altar', category: 'pooja-room', title: 'Pooja Room' },
  { id: '25', src: '/pr/pr (3).jpeg', alt: 'Pooja Room with Altar', category: 'pooja-room', title: 'Pooja Room' },
  { id: '26', src: '/pr/pr (4).jpeg', alt: 'Pooja Room and Altar', category: 'pooja-room', title: 'Pooja Room' },
  
  // Ground Floor Bedroom
  { id: '27', src: '/gfb/gfb (1).jpg', alt: 'Ground Floor Master Bedroom', category: 'ground-bedroom', title: 'Ground Floor Bedroom' },
  { id: '29', src: '/gfb/gfb (2).jpg', alt: 'Ground Bedroom Wardrobe', category: 'ground-bedroom', title: 'Ground Floor Bedroom' },
  { id: '30', src: '/gfb/gfb (3).jpg', alt: 'Ground Bedroom', category: 'ground-bedroom', title: 'Ground Floor Bedroom' },
  { id: '31', src: '/gfb/gfb (4).jpg', alt: 'Ground floor', category: 'ground-bedroom', title: 'Ground Floor Bedroom' },
  { id: '32', src: '/gfb/gfb (5).jpg', alt: 'Ground Wardrobe', category: 'ground-bedroom', title: 'Ground Floor Bedroom' },

  // First Floor Lobby & Staircase
  { id: '33', src: '/1stfls/1stfls (1).jpg', alt: 'First Floor Lobby', category: 'first-lobby', title: '1st Floor Lobby & Staircase' },
  { id: '34', src: '/1stfls/1stfls (2).jpg', alt: 'Elegant Staircase', category: 'first-lobby', title: '1st Floor Lobby & Staircase' },
  { id: '35', src: '/1stfls/1stfls (3).jpg', alt: 'Elegant Lobby', category: 'first-lobby', title: '1st Floor Lobby & Staircase' },
  { id: '36', src: '/1stfls/1stfls (4).jpg', alt: 'Staircase', category: 'first-lobby', title: '1st Floor Lobby & Staircase' },
  
  // First Floor 1st Bedroom
  { id: '37', src: '/1stfb1/1stfb1 (1).jpg', alt: 'First Floor First Bedroom', category: 'first-bedroom1', title: '1st Floor 1st Bedroom' },
  { id: '38', src: '/1stfb1/1stfb1 (2).jpg', alt: 'Bedroom Window View1', category: 'first-bedroom1', title: '1st Floor 1st Bedroom' },
  { id: '39', src: '/1stfb1/1stfb1 (3).jpg', alt: 'Bedroom Window View2', category: 'first-bedroom1', title: '1st Floor 1st Bedroom' },
  { id: '40', src: '/1stfb1/1stfb1 (4).jpg', alt: 'Bedroom Window View3', category: 'first-bedroom1', title: '1st Floor 1st Bedroom' },
  
  // First Floor 2nd Bedroom
  { id: '41', src: '/1stfb2/1stfb2 (1).jpg', alt: 'First Floor Second Bedroom', category: 'first-bedroom2', title: '1st Floor 2nd Bedroom' },
  { id: '42', src: '/1stfb2/1stfb2 (2).jpg', alt: 'Second Bedroom Study Area', category: 'first-bedroom2', title: '1st Floor 2nd Bedroom' },
  { id: '43', src: '/1stfb2/1stfb2 (3).jpg', alt: 'Second Bedroom Study Area1', category: 'first-bedroom2', title: '1st Floor 2nd Bedroom' },
  { id: '44', src: '/1stfb2/1stfb2 (4).jpg', alt: 'Second Bedroom Study Area2', category: 'first-bedroom2', title: '1st Floor 2nd Bedroom' },
  
  // Mezzanine Floor Bedroom
  { id: '45', src: '/mfb/mfb (1).jpg', alt: 'Mezzanine Floor Bedroom', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '46', src: '/mfb/mfb (2).jpg', alt: 'Mezzanine Bedroom Skylight1', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '47', src: '/mfb/mfb (3).jpg', alt: 'Mezzanine Bedroom Skylight2', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '48', src: '/mfb/mfb (4).jpg', alt: 'Mezzanine Bedroom Skylight3', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '49', src: '/mfb/mfb (5).jpg', alt: 'Mezzanine Bedroom Skylight4', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '50', src: '/mfb/mfb (6).jpg', alt: 'Mezzanine Bedroom Skylight5', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '51', src: '/mfb/mfb (7).jpg', alt: 'Mezzanine Bedroom Skylight5', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
  { id: '52', src: '/mfb/mfb (8).jpg', alt: 'Mezzanine Bedroom Skylight6', category: 'mezzanine-bedroom', title: 'Mezzanine Floor Bedroom' },
];
