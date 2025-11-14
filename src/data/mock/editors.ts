import { Editor } from '@/types';

export interface EditorItem extends Editor {
  activeProjects: number;
}

export const mockEditors: EditorItem[] = [
  {
    id: 'editor-1',
    name: 'Thi Hoa Nguyen',
    email: 'hoa.nguyen@photo-pro.com',
    phone: '+84 901 234 567',
    specialties: ['Color Grading', 'Retouching', 'Architecture'],
    skills: ['Photoshop', 'Lightroom', 'Capture One', 'DaVinci Resolve'],
    hourlyRate: 65,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
      startTime: '09:00',
      endTime: '18:00',
      unavailableDates: []
    },
    avatar: '/images/avatars/editor-1.jpg',
    rating: 4.9,
    totalProjects: 156,
    completedProjects: 148,
    joinDate: '2023-01-15',
    bio: 'Photo editor with 5 years of experience across architecture and interior projects.',
    portfolio: [
      '/images/portfolio/editor-1-1.jpg',
      '/images/portfolio/editor-1-2.jpg',
      '/images/portfolio/editor-1-3.jpg'
    ],
    currentWorkload: 3,
    maxWorkload: 5,
    activeProjects: 3
  },
  {
    id: 'editor-2',
    name: 'Van Minh Tran',
    email: 'minh.tran@photo-pro.com',
    phone: '+84 902 345 678',
    specialties: ['Fashion', 'Wedding', 'Commercial'],
    skills: ['Photoshop', 'Lightroom', 'After Effects', 'Premiere Pro'],
    hourlyRate: 78,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
      sunday: false,
      startTime: '08:00',
      endTime: '20:00',
      unavailableDates: ['2024-02-14', '2024-02-15']
    },
    avatar: '/images/avatars/editor-2.jpg',
    rating: 4.8,
    totalProjects: 203,
    completedProjects: 195,
    joinDate: '2022-08-20',
    bio: 'Senior editor with 6 years of experience in fashion, wedding, and commercial work.',
    portfolio: [
      '/images/portfolio/editor-2-1.jpg',
      '/images/portfolio/editor-2-2.jpg',
      '/images/portfolio/editor-2-3.jpg'
    ],
    currentWorkload: 4,
    maxWorkload: 6,
    activeProjects: 4
  },
  {
    id: 'editor-3',
    name: 'Lan Anh Le',
    email: 'lananh.le@photo-pro.com',
    phone: '+84 903 456 789',
    specialties: ['Interior Design', 'Product Photography', 'Real Estate'],
    skills: ['Photoshop', 'Lightroom', 'Sketch', 'Figma'],
    hourlyRate: 60,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
      startTime: '10:00',
      endTime: '19:00',
      unavailableDates: []
    },
    avatar: '/images/avatars/editor-3.jpg',
    rating: 4.7,
    totalProjects: 98,
    completedProjects: 92,
    joinDate: '2023-06-10',
    bio: 'Interior and real-estate retouching specialist known for refined, clean aesthetics.',
    portfolio: [
      '/images/portfolio/editor-3-1.jpg',
      '/images/portfolio/editor-3-2.jpg',
      '/images/portfolio/editor-3-3.jpg'
    ],
    currentWorkload: 2,
    maxWorkload: 4,
    activeProjects: 2
  },
  {
    id: 'editor-4',
    name: 'Duc Thanh Pham',
    email: 'thanh.pham@photo-pro.com',
    phone: '+84 904 567 890',
    specialties: ['Construction Progress', 'Before-After', 'Documentary'],
    skills: ['Photoshop', 'Lightroom', 'Capture One', 'Luminar'],
    hourlyRate: 70,
    availability: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
      sunday: true,
      startTime: '08:00',
      endTime: '22:00',
      unavailableDates: ['2024-01-30', '2024-01-31']
    },
    avatar: '/images/avatars/editor-4.jpg',
    rating: 4.6,
    totalProjects: 134,
    completedProjects: 128,
    joinDate: '2022-12-01',
    bio: 'Focuses on construction and progress imagery with high-volume batch processing skills.',
    portfolio: [
      '/images/portfolio/editor-4-1.jpg',
      '/images/portfolio/editor-4-2.jpg',
      '/images/portfolio/editor-4-3.jpg'
    ],
    currentWorkload: 5,
    maxWorkload: 7,
    activeProjects: 5
  }
];

export const getEditorById = (id: string): Editor | undefined => {
  return mockEditors.find(editor => editor.id === id);
};

export const getAvailableEditors = (): Editor[] => {
  return mockEditors.filter(editor => editor.currentWorkload < editor.maxWorkload);
};

export const getEditorsBySpecialty = (specialty: string): Editor[] => {
  return mockEditors.filter(editor => 
    editor.specialties.some(s => s.toLowerCase().includes(specialty.toLowerCase()))
  );
};