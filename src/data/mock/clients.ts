import { Client } from '@/types';

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Minh Tuan Nguyen',
    email: 'tuan.nguyen@gmail.com',
    phone: '+84 901 234 567',
    tier: 'VIP',
    avatar: '/avatars/client1.jpg',
    company: 'Individual',
    address: 'Vinhomes Central Park, Binh Thanh District, Ho Chi Minh City',
    totalProjects: 3,
    totalSpent: 45000,
    joinDate: '2023-06-15',
    notes: 'Luxury homeowner with ongoing needs for interior completion shoots'
  },
  {
    id: 'client-2',
    name: 'Thi Huong Le',
    email: 'huong.le@luxury-design.vn',
    phone: '+84 902 345 678',
    tier: 'Regular',
    avatar: '/avatars/client2.jpg',
    company: 'Luxury Interior Design',
    address: 'Thao Dien Ward, District 2, Ho Chi Minh City',
    totalProjects: 5,
    totalSpent: 85000,
    joinDate: '2023-03-20',
    notes: 'Interior design studio requiring photography for completed projects'
  },
  {
    id: 'client-3',
    name: 'Hoa Binh Construction Co.',
    email: 'photo@hoabinhcorp.vn',
    phone: '+84 903 456 789',
    tier: 'VIP',
    avatar: '/avatars/client3.jpg',
    company: 'Hoa Binh Construction Co.',
    address: '123 Le Lai Street, District 1, Ho Chi Minh City',
    totalProjects: 12,
    totalSpent: 180000,
    joinDate: '2022-11-10',
    notes: 'General contractor needing monthly construction progress coverage'
  },
  {
    id: 'client-4',
    name: 'Van Duc Tran',
    email: 'duc.tran@gmail.com',
    phone: '+84 904 567 890',
    tier: 'Regular',
    avatar: '/avatars/client4.jpg',
    company: 'Individual',
    address: 'Binh Thanh District, Ho Chi Minh City',
    totalProjects: 1,
    totalSpent: 12000,
    joinDate: '2024-01-05',
    notes: 'Homeowner documenting before-and-after renovation results'
  },
  {
    id: 'client-5',
    name: 'Luxury Interior Showroom',
    email: 'marketing@luxury-furniture.vn',
    phone: '+84 905 678 901',
    tier: 'VIP',
    avatar: '/avatars/client5.jpg',
    company: 'Luxury Interior Showroom',
    address: 'Nguyen Hue Street, District 1, Ho Chi Minh City',
    totalProjects: 8,
    totalSpent: 120000,
    joinDate: '2023-02-15',
    notes: 'Premium furniture showroom scheduling recurring product shoots'
  },
  {
    id: 'client-6',
    name: 'Dalat Boutique Hotel',
    email: 'manager@dalatboutique.com',
    phone: '+84 906 789 012',
    tier: 'VIP',
    avatar: '/avatars/client6.jpg',
    company: 'Dalat Boutique Hotel',
    address: 'Tran Phu Street, Da Lat City',
    totalProjects: 4,
    totalSpent: 95000,
    joinDate: '2023-05-20',
    notes: 'Boutique hotel commissioning marketing imagery for web and social'
  },
  {
    id: 'client-7',
    name: 'WorkHub Vietnam',
    email: 'admin@workhub.vn',
    phone: '+84 907 890 123',
    tier: 'Regular',
    avatar: '/avatars/client7.jpg',
    company: 'WorkHub Vietnam',
    address: 'Vo Van Tan Street, District 3, Ho Chi Minh City',
    totalProjects: 2,
    totalSpent: 35000,
    joinDate: '2023-09-10',
    notes: 'Co-working space producing promotional photography'
  },
  {
    id: 'client-8',
    name: 'Sunwah Group',
    email: 'projects@sunwah.com',
    phone: '+84 908 901 234',
    tier: 'VIP',
    avatar: '/avatars/client8.jpg',
    company: 'Sunwah Group',
    address: 'Nguyen Huu Canh Street, Binh Thanh District, Ho Chi Minh City',
    totalProjects: 15,
    totalSpent: 450000,
    joinDate: '2022-08-15',
    notes: 'Major real-estate developer covering progress and completion milestones'
  }
];

// Helper functions
export const getClientById = (id: string): Client | undefined => {
  return mockClients.find(client => client.id === id);
};

export const getVIPClients = (): Client[] => {
  return mockClients.filter(client => client.tier === 'VIP');
};

export const getRegularClients = (): Client[] => {
  return mockClients.filter(client => client.tier === 'Regular');
};
