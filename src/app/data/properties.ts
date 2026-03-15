export interface Property {
  id: string;
  name: string;
  type: 'PG' | 'Hostel';
  city: string;
  area: string;
  price: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  images: string[];
  videoUrl?: string;
  has360View?: boolean;
  amenities: string[];
  gender: 'Male' | 'Female' | 'Co-ed';
  availableFrom: string;
  occupancy: 'Single' | 'Double' | 'Triple' | 'Multiple';
  isFavorite?: boolean;
  isGuestFavorite?: boolean;
  description: string;
  distance?: string;
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Modern PG in Koramangala',
    type: 'PG',
    city: 'Bangalore',
    area: 'Koramangala',
    price: 32500,
    rating: 4.8,
    reviewCount: 124,
    imageUrl: 'https://images.unsplash.com/photo-1711517479380-9fa1735be261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3N0ZWwlMjBiZWRyb29tJTIwaW5kaWF8ZW58MXx8fHwxNzczNTQ3NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1711517479380-9fa1735be261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3N0ZWwlMjBiZWRyb29tJTIwaW5kaWF8ZW58MXx8fHwxNzczNTQ3NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJhdGhyb29tJTIwbW9kZXJufGVufDF8fHx8MTc3MzU0NzkzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716705293226-b4a6c008992e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwZGluaW5nJTIwYXJlYXxlbnwxfHx8fDE3NzM1NDc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1687794079217-c877ba6aae84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMHJvb20lMjBkZXNrfGVufDF8fHx8MTc3MzU0NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    has360View: true,
    amenities: ['WiFi', 'AC', 'Meals', 'Laundry', 'Power Backup'],
    gender: 'Male',
    availableFrom: 'Immediately',
    occupancy: 'Double',
    description: 'Premium PG accommodation in the heart of Koramangala with all modern amenities. Close to tech parks and metro station.',
  },
  {
    id: '2',
    name: 'Student Hostel - Powai',
    type: 'Hostel',
    city: 'Mumbai',
    area: 'Powai',
    price: 35000,
    rating: 4.7,
    reviewCount: 89,
    imageUrl: 'https://images.unsplash.com/photo-1768289269971-6171457bed13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYWNjb21tb2RhdGlvbiUyMHJvb218ZW58MXx8fHwxNzczNTQ3NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1768289269971-6171457bed13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYWNjb21tb2RhdGlvbiUyMHJvb218ZW58MXx8fHwxNzczNTQ3NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1768118422932-4cdcca2ced8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxjb255JTIwdmlldyUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1765728617805-b9f22d64e5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwcm9vbXxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448721149-aa0ce8e1b2c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNlcHRpb24lMjBsb2JieSUyMG1vZGVybnxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1594130139005-3f0c0f0e7c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9zdGVsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNTQ3NTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    has360View: true,
    amenities: ['WiFi', 'Gym', 'Study Room', 'Cafeteria', 'Security'],
    gender: 'Co-ed',
    availableFrom: 'April 2026',
    occupancy: 'Single',
    isGuestFavorite: true,
    description: 'Fully equipped student hostel near IIT Bombay. Spacious rooms with modern facilities and 24/7 security.',
  },
  {
    id: '3',
    name: 'Premium Hostel - Connaught Place',
    type: 'Hostel',
    city: 'Delhi',
    area: 'Connaught Place',
    price: 48000,
    rating: 4.9,
    reviewCount: 156,
    imageUrl: 'https://images.unsplash.com/photo-1594130139005-3f0c0f0e7c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9zdGVsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNTQ3NTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1594130139005-3f0c0f0e7c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9zdGVsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNTQ3NTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716705293226-b4a6c008992e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwZGluaW5nJTIwYXJlYXxlbnwxfHx8fDE3NzM1NDc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJhdGhyb29tJTIwbW9kZXJufGVufDF8fHx8MTc3MzU0NzkzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    has360View: false,
    amenities: ['WiFi', 'AC', 'Meals', 'Housekeeping', 'Metro Access'],
    gender: 'Female',
    availableFrom: 'Immediately',
    occupancy: 'Double',
    description: 'Located in central Delhi with easy metro connectivity. Safe and secure environment for female students.',
  },
  {
    id: '4',
    name: 'Cozy PG in Varca',
    type: 'PG',
    city: 'Goa',
    area: 'Varca',
    price: 25500,
    rating: 4.6,
    reviewCount: 67,
    imageUrl: 'https://images.unsplash.com/photo-1495197359483-d092478c170a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHN0dWRlbnQlMjByb29tfGVufDF8fHx8MTc3MzU0NzU5NXww&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1495197359483-d092478c170a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHN0dWRlbnQlMjByb29tfGVufDF8fHx8MTc3MzU0NzU5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1768118422932-4cdcca2ced8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxjb255JTIwdmlldyUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1687794079217-c877ba6aae84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMHJvb20lMjBkZXNrfGVufDF8fHx8MTc3MzU0NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716705293226-b4a6c008992e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwZGluaW5nJTIwYXJlYXxlbnwxfHx8fDE3NzM1NDc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    has360View: true,
    amenities: ['WiFi', 'Meals', 'Parking', 'Common Area'],
    gender: 'Co-ed',
    availableFrom: 'April 2026',
    occupancy: 'Triple',
    isGuestFavorite: true,
    description: 'Peaceful PG near the beach. Perfect for students looking for a calm study environment.',
  },
  {
    id: '5',
    name: 'Modern Hostel - Velachery',
    type: 'Hostel',
    city: 'Chennai',
    area: 'Velachery',
    price: 29000,
    rating: 4.5,
    reviewCount: 92,
    imageUrl: 'https://images.unsplash.com/photo-1767884162402-683fdd430046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaGFyZWQlMjBhY2NvbW1vZGF0aW9ufGVufDF8fHx8MTc3MzU0NzU5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1767884162402-683fdd430046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaGFyZWQlMjBhY2NvbW1vZGF0aW9ufGVufDF8fHx8MTc3MzU0NzU5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJhdGhyb29tJTIwbW9kZXJufGVufDF8fHx8MTc3MzU0NzkzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1765728617805-b9f22d64e5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwcm9vbXxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    has360View: false,
    amenities: ['WiFi', 'AC', 'Laundry', 'Power Backup', 'Recreation Room'],
    gender: 'Male',
    availableFrom: 'Immediately',
    occupancy: 'Double',
    description: 'Well-maintained hostel with excellent facilities. Close to colleges and IT companies.',
  },
  {
    id: '6',
    name: 'Student PG - Aundh',
    type: 'PG',
    city: 'Pune',
    area: 'Aundh',
    price: 28500,
    rating: 4.7,
    reviewCount: 78,
    imageUrl: 'https://images.unsplash.com/photo-1688724740479-082da10d0bac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3N0ZWwlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwaW5kaWF8ZW58MXx8fHwxNzczNTQ3NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1688724740479-082da10d0bac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3N0ZWwlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwaW5kaWF8ZW58MXx8fHwxNzczNTQ3NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1687794079217-c877ba6aae84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMHJvb20lMjBkZXNrfGVufDF8fHx8MTc3MzU0NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716705293226-b4a6c008992e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwZGluaW5nJTIwYXJlYXxlbnwxfHx8fDE3NzM1NDc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    amenities: ['WiFi', 'Meals', 'Study Room', 'Parking'],
    gender: 'Female',
    availableFrom: 'May 2026',
    occupancy: 'Single',
    description: 'Safe and comfortable PG for female students in Aundh. Homely food and friendly environment.',
  },
  {
    id: '7',
    name: 'Elite Hostel - Salt Lake',
    type: 'Hostel',
    city: 'Kolkata',
    area: 'Salt Lake',
    price: 33500,
    rating: 4.8,
    reviewCount: 110,
    imageUrl: 'https://images.unsplash.com/photo-1567684014761-b65e2e59b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaG91c2luZyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3MzU0NzU5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1567684014761-b65e2e59b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaG91c2luZyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3MzU0NzU5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448721149-aa0ce8e1b2c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNlcHRpb24lMjBsb2JieSUyMG1vZGVybnxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1765728617805-b9f22d64e5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwcm9vbXxlbnwxfHx8fDE3NzM1NDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJhdGhyb29tJTIwbW9kZXJufGVufDF8fHx8MTc3MzU0NzkzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    has360View: true,
    amenities: ['WiFi', 'AC', 'Meals', 'Gym', 'Library', '24x7 Security'],
    gender: 'Male',
    availableFrom: 'Immediately',
    occupancy: 'Single',
    description: 'Premium hostel facility in Salt Lake City with all modern amenities. Walking distance to tech hub.',
  },
  {
    id: '8',
    name: 'Budget PG - Whitefield',
    type: 'PG',
    city: 'Bangalore',
    area: 'Whitefield',
    price: 26500,
    rating: 4.4,
    reviewCount: 54,
    imageUrl: 'https://images.unsplash.com/photo-1711517479380-9fa1735be261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZyUyMGJlZHJvb20lMjBpbmRpYXxlbnwxfHx8fDE3NzM1NDc1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1711517479380-9fa1735be261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZyUyMGJlZHJvb20lMjBpbmRpYXxlbnwxfHx8fDE3NzM1NDc1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNDY2NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716705293226-b4a6c008992e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwZGluaW5nJTIwYXJlYXxlbnwxfHx8fDE3NzM1NDc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1687794079217-c877ba6aae84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMHJvb20lMjBkZXNrfGVufDF8fHx8MTc3MzU0NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    amenities: ['WiFi', 'Meals', 'Parking', 'Power Backup'],
    gender: 'Co-ed',
    availableFrom: 'April 2026',
    occupancy: 'Triple',
    description: 'Affordable PG with basic amenities in Whitefield. Good connectivity to IT companies.',
  },
];

export const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Chennai', 'Hyderabad', 'Kolkata', 'Goa'];