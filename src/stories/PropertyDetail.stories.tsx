import type { Meta, StoryObj } from '@storybook/react';
import PropertyDetail from '@/components/PropertyDetail';

const meta = {
  title: 'Components/PropertyDetail',
  component: PropertyDetail,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The property title displayed in the header',
    },
    location: {
      control: { type: 'text' },
      description: 'Property location',
    },
    price: {
      control: { type: 'number', min: 50, max: 2000, step: 10 },
      description: 'Nightly price in USD',
    },
    rating: {
      control: { type: 'number', min: 1, max: 5, step: 0.1 },
      description: 'Property rating out of 5',
    },
    guests: {
      control: { type: 'number', min: 1, max: 20 },
      description: 'Maximum number of guests',
    },
    bedrooms: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Number of bedrooms',
    },
    beds: {
      control: { type: 'number', min: 1, max: 15 },
      description: 'Number of beds',
    },
    bathrooms: {
      control: { type: 'number', min: 1, max: 8, step: 0.5 },
      description: 'Number of bathrooms',
    },
    isWishlisted: {
      control: { type: 'boolean' },
      description: "Whether the property is in the user's wishlist",
    },
  },
} satisfies Meta<typeof PropertyDetail>;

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
      'Escape to this stunning beachfront villa featuring panoramic ocean views, modern amenities, and direct beach access. Perfect for families or groups seeking a luxurious coastal retreat.',
    highlights: [
      'Beachfront location with private access',
      'Infinity pool overlooking the ocean',
      'Fully equipped gourmet kitchen',
      'Spacious outdoor entertainment area',
    ],
    isWishlisted: false,
  },
};

export const WishlistedProperty: Story = {
  args: {
    id: '2',
    title: 'Cozy Mountain Cabin Retreat',
    location: 'Aspen, Colorado',
    host: {
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      joinedDate: 'Joined in 2020',
      isSuperhost: false,
    },
    rating: 4.8,
    reviews: 89,
    price: 275,
    images: [
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    ],
    guests: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    amenities: ['Wifi', 'Kitchen', 'Free parking', 'Fireplace', 'TV', 'Coffee maker'],
    description:
      'A charming mountain cabin nestled in the heart of Aspen, offering stunning mountain views and easy access to skiing and hiking trails. Perfect for a peaceful getaway.',
    highlights: [
      'Mountain views from every window',
      'Wood-burning fireplace',
      'Fully stocked kitchen',
      'Walking distance to ski lifts',
    ],
    isWishlisted: true,
  },
  argTypes: {
    isWishlisted: {
      table: { disable: true },
    },
  },
};

export const BudgetProperty: Story = {
  args: {
    id: '3',
    title: 'Modern Studio Apartment',
    location: 'Austin, Texas',
    host: {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      joinedDate: 'Joined in 2021',
      isSuperhost: true,
    },
    rating: 4.6,
    reviews: 45,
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
      "A sleek and modern studio apartment in the heart of Austin. Perfect for couples or solo travelers looking to explore the city's vibrant music and food scene.",
    highlights: [
      'Downtown location',
      'Modern furnishings',
      'High-speed internet',
      'Walking distance to attractions',
    ],
    isWishlisted: false,
  },
};

export const RegularHostProperty: Story = {
  args: {
    id: '4',
    title: 'Family Home with Garden',
    location: 'Portland, Oregon',
    host: {
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
      joinedDate: 'Joined in 2022',
      isSuperhost: false,
    },
    rating: 4.3,
    reviews: 23,
    price: 180,
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80',
    ],
    guests: 5,
    bedrooms: 2,
    beds: 3,
    bathrooms: 1.5,
    amenities: ['Wifi', 'Kitchen', 'Free parking', 'Garden', 'TV'],
    description:
      'A comfortable family home with a beautiful garden, perfect for families visiting Portland. Close to parks and family-friendly attractions.',
    highlights: [
      'Private garden space',
      'Family-friendly neighborhood',
      'Full kitchen facilities',
      'Near public transportation',
    ],
    isWishlisted: false,
  },
};
