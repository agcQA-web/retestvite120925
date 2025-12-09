import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Property title',
    },
    location: {
      control: { type: 'text' },
      description: 'Property location',
    },
    price: {
      control: { type: 'number', min: 50, max: 1000, step: 25 },
      description: 'Price per night',
    },
    rating: {
      control: { type: 'number', min: 1, max: 5, step: 0.1 },
      description: 'Property rating',
    },
    reviews: {
      control: { type: 'number', min: 0, max: 500, step: 1 },
      description: 'Number of reviews',
    },
    guests: {
      control: { type: 'number', min: 1, max: 16, step: 1 },
      description: 'Maximum guests',
    },
    bedrooms: {
      control: { type: 'number', min: 1, max: 8, step: 1 },
      description: 'Number of bedrooms',
    },
    beds: {
      control: { type: 'number', min: 1, max: 12, step: 1 },
      description: 'Number of beds',
    },
    bathrooms: {
      control: { type: 'number', min: 1, max: 6, step: 0.5 },
      description: 'Number of bathrooms',
    },
    isWishlisted: {
      control: { type: 'boolean' },
      description: 'Initial wishlist state',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: '1',
    title: 'Luxurious Beachfront Villa with Ocean Views',
    location: 'Malibu, California',
    host: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      joinedDate: 'Joined in 2019',
      isSuperhost: true,
    },
    rating: 4.95,
    reviews: 127,
    price: 450,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    guests: 8,
    bedrooms: 4,
    beds: 5,
    bathrooms: 3,
    amenities: [
      'Wifi',
      'Kitchen',
      'Free parking',
      'Pool',
      'Hot tub',
      'TV',
      'Coffee maker',
      'Beach access',
    ],
    description:
      'Escape to this stunning beachfront villa featuring panoramic ocean views, modern amenities, and direct beach access. Perfect for families or groups seeking a luxurious coastal retreat with world-class amenities and unparalleled comfort.',
    highlights: [
      'Beachfront location with private access',
      'Infinity pool overlooking the ocean',
      'Fully equipped gourmet kitchen',
      'Spacious outdoor entertainment area',
    ],
    isWishlisted: false,
  },
};

export const BudgetProperty: Story = {
  args: {
    id: '2',
    title: 'Cozy Downtown Apartment',
    location: 'Austin, Texas',
    host: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      joinedDate: 'Joined in 2021',
      isSuperhost: false,
    },
    rating: 4.2,
    reviews: 43,
    price: 85,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    ],
    guests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    amenities: ['Wifi', 'Kitchen', 'TV', 'Coffee maker'],
    description:
      "A comfortable and well-located apartment in the heart of downtown Austin. Perfect for couples or solo travelers looking to explore the city's vibrant music and food scene.",
    highlights: [
      'Walking distance to downtown attractions',
      'Fully equipped kitchenette',
      'High-speed internet for remote work',
    ],
    isWishlisted: false,
  },
  argTypes: {
    price: {
      control: { type: 'number', min: 50, max: 200, step: 5 },
    },
  },
};

export const WishlistedProperty: Story = {
  args: {
    id: '3',
    title: 'Mountain Retreat Cabin',
    location: 'Aspen, Colorado',
    host: {
      name: 'Emma Thompson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      joinedDate: 'Joined in 2018',
      isSuperhost: true,
    },
    rating: 4.8,
    reviews: 89,
    price: 320,
    images: [
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    ],
    guests: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    amenities: [
      'Wifi',
      'Free parking',
      'TV',
      'Coffee maker',
      'Fireplace',
      'Mountain views',
    ],
    description:
      'Nestled in the Rocky Mountains, this charming cabin offers breathtaking views and easy access to world-class skiing and hiking trails. The perfect escape for nature lovers.',
    highlights: [
      'Stunning mountain views from every window',
      'Cozy fireplace for winter evenings',
      'Minutes from ski slopes and hiking trails',
      'Private hot tub on the deck',
    ],
    isWishlisted: true,
  },
  argTypes: {
    isWishlisted: {
      table: { disable: true },
    },
  },
};

export const LargeGroupProperty: Story = {
  args: {
    id: '4',
    title: 'Grand Estate for Large Groups',
    location: 'Napa Valley, California',
    host: {
      name: 'Robert Williams',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
      joinedDate: 'Joined in 2017',
      isSuperhost: true,
    },
    rating: 4.9,
    reviews: 156,
    price: 750,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    ],
    guests: 16,
    bedrooms: 8,
    beds: 12,
    bathrooms: 6,
    amenities: [
      'Wifi',
      'Kitchen',
      'Free parking',
      'Pool',
      'Hot tub',
      'TV',
      'Coffee maker',
      'Wine cellar',
      'Tennis court',
      'Event space',
    ],
    description:
      'An magnificent estate perfect for weddings, corporate retreats, and large family gatherings. Set on 20 acres of pristine Napa Valley vineyards with luxury amenities throughout.',
    highlights: [
      '20-acre vineyard estate with wine cellar',
      'Professional-grade event spaces',
      'Olympic-sized swimming pool and spa',
      'Private tennis court and fitness center',
      'Gourmet kitchen with commercial appliances',
    ],
    isWishlisted: false,
  },
};
