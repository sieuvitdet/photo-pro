import { Photographer } from '@/types';

export const mockPhotographers: Photographer[] = [
  {
    id: 'photographer-1',
    name: 'Hung Tran',
    email: 'hung.tran@photopro.vn',
    phone: '+84 911 111 111',
    specialties: ['Interior', 'Architecture', 'Real Estate'],
    equipment: [
      'Canon R5',
      'Canon TS-E 17mm f/4L',
      'Canon TS-E 24mm f/3.5L II',
      'Profoto B10',
      'Manfrotto Tripod'
    ],
    hourlyRate: 65,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
      sunday: false,
      unavailableDates: ['2024-01-25', '2024-01-26'] // Booked dates
    },
    avatar: '/avatars/photographer1.jpg',
    rating: 4.9,
    totalProjects: 87,
    completedProjects: 82,
    joinDate: '2021-06-10',
    bio: 'Interior and architecture photographer with 5+ years of experience working alongside leading design studios in Ho Chi Minh City.',
    portfolio: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace'
    ]
  },
  {
    id: 'photographer-2',
    name: 'Thi Mai Nguyen',
    email: 'mai.nguyen@photopro.vn',
    phone: '+84 922 222 222',
    specialties: ['Interior', 'Construction', 'Detail Shots'],
    equipment: [
      'Nikon D850',
      'Nikon 14-24mm f/2.8',
      'Nikon 24-70mm f/2.8',
      'Godox AD600Pro',
      'Gitzo Tripod'
    ],
    hourlyRate: 55,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
      unavailableDates: ['2024-01-20', '2024-01-21', '2024-01-22']
    },
    avatar: '/avatars/photographer2.jpg',
    rating: 4.8,
    totalProjects: 65,
    completedProjects: 61,
    joinDate: '2022-03-15',
    bio: 'Specializes in construction progress and finished interiors with hands-on experience supporting major construction and design firms.',
    portfolio: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e'
    ]
  },
  {
    id: 'photographer-3',
    name: 'Minh Quan Pham',
    email: 'quan.pham@photopro.vn',
    phone: '+84 933 333 333',
    specialties: ['Architecture', 'Exterior', 'Aerial Photography'],
    equipment: [
      'Sony A7R IV',
      'Sony 16-35mm f/2.8 GM',
      'Sony 24-70mm f/2.8 GM',
      'DJI Mavic 3 Pro',
      'Profoto B10 Plus'
    ],
    hourlyRate: 78,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
      sunday: true,
      unavailableDates: []
    },
    avatar: '/avatars/photographer3.jpg',
    rating: 4.95,
    totalProjects: 103,
    completedProjects: 98,
    joinDate: '2020-11-20',
    bio: 'Architecture and aerial photography expert with a licensed drone pilot certification and a portfolio of large real-estate projects.',
    portfolio: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5',
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e'
    ]
  },
  {
    id: 'photographer-4',
    name: 'Thi Phuong Le',
    email: 'phuong.le@photopro.vn',
    phone: '+84 944 444 444',
    specialties: ['Interior', 'Detail Shots', 'Product Photography'],
    equipment: [
      'Canon R6',
      'Canon RF 15-35mm f/2.8L',
      'Canon RF 24-70mm f/2.8L',
      'Canon RF 70-200mm f/2.8L',
      'Profoto B10'
    ],
    hourlyRate: 60,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
      sunday: false,
      unavailableDates: ['2024-01-28', '2024-01-29', '2024-01-30']
    },
    avatar: '/avatars/photographer4.jpg',
    rating: 4.85,
    totalProjects: 72,
    completedProjects: 69,
    joinDate: '2021-08-05',
    bio: 'Focuses on interior detail and product photography with strong command of both natural light and studio setups.',
    portfolio: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136'
    ]
  },
  {
    id: 'photographer-5',
    name: 'Van Nam Hoang',
    email: 'nam.hoang@photopro.vn',
    phone: '+84 955 555 555',
    specialties: ['Construction', 'Progress Photography', 'Architecture'],
    equipment: [
      'Nikon Z7 II',
      'Nikon Z 14-30mm f/4',
      'Nikon Z 24-70mm f/2.8',
      'DJI Mini 3 Pro',
      'Manfrotto Tripod'
    ],
    hourlyRate: 52,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
      unavailableDates: []
    },
    avatar: '/avatars/photographer5.jpg',
    rating: 4.75,
    totalProjects: 58,
    completedProjects: 55,
    joinDate: '2022-07-12',
    bio: 'Construction and progress photographer holding safety certifications and extensive onsite experience.',
    portfolio: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2'
    ]
  }
];

// Helper functions
export const getPhotographerById = (id: string): Photographer | undefined => {
  return mockPhotographers.find(photographer => photographer.id === id);
};

export const getAvailablePhotographers = (date?: string): Photographer[] => {
  if (!date) return mockPhotographers;

  return mockPhotographers.filter(photographer => {
    const unavailableDates = photographer.availability.unavailableDates || [];
    return !unavailableDates.includes(date);
  });
};

export const getPhotographersBySpecialty = (specialty: string): Photographer[] => {
  return mockPhotographers.filter(photographer =>
    photographer.specialties.includes(specialty)
  );
};

export const getTopRatedPhotographers = (limit: number = 5): Photographer[] => {
  return [...mockPhotographers]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};
