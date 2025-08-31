export const mockWishlists = [
  {
    id: '1',
    title: 'Birthday Wishlist 2024',
    description: 'Things I would love for my birthday this year',
    category: 'birthday',
    isPublic: true,
    createdAt: '2024-01-15',
    totalValue: 1250,
    contributedValue: 320,
    items: [
      {
        id: '1',
        name: 'MacBook Pro 14"',
        description: 'For work and creative projects',
        price: 1999,
        contributedAmount: 250,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
        priority: 'high',
        purchased: false
      },
      {
        id: '2',
        name: 'AirPods Pro',
        description: 'For music and calls',
        price: 249,
        contributedAmount: 70,
        image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400',
        priority: 'medium',
        purchased: false
      }
    ],
    contributors: [
      { name: 'Anna', amount: 100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna' },
      { name: 'John', amount: 150, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
      { name: 'Maria', amount: 70, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria' }
    ]
  },
  {
    id: '2',
    title: 'Travel Dreams',
    description: 'Planning my next adventure',
    category: 'travel',
    isPublic: true,
    createdAt: '2024-02-01',
    totalValue: 3200,
    contributedValue: 800,
    items: [
      {
        id: '3',
        name: 'Flight to Japan',
        description: 'Round trip to Tokyo',
        price: 1200,
        contributedAmount: 300,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
        priority: 'high',
        purchased: false
      },
      {
        id: '4',
        name: 'Hotel in Tokyo',
        description: '7 nights stay',
        price: 800,
        contributedAmount: 200,
        image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400',
        priority: 'high',
        purchased: false
      }
    ],
    contributors: [
      { name: 'Mom', amount: 300, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mom' },
      { name: 'Dad', amount: 500, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dad' }
    ]
  },
  {
    id: '3',
    title: 'Beauty Essentials',
    description: 'Building my dream skincare and makeup collection',
    category: 'beauty',
    isPublic: true,
    createdAt: '2024-02-15',
    totalValue: 850,
    contributedValue: 200,
    items: [
      {
        id: '5',
        name: 'Dyson Airwrap Styler',
        description: 'For perfect hair styling',
        price: 600,
        contributedAmount: 150,
        image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400',
        priority: 'high',
        purchased: false
      },
      {
        id: '6',
        name: 'Charlotte Tilbury Makeup Set',
        description: 'Complete makeup collection',
        price: 250,
        contributedAmount: 50,
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
        priority: 'medium',
        purchased: false
      }
    ],
    contributors: [
      { name: 'Emma', amount: 100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma&backgroundColor=fbb6ce,c084fc,a78bfa' },
      { name: 'Sophie', amount: 100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie&backgroundColor=fb7185,ec4899,f472b6' }
    ]
  },
  {
    id: '4',
    title: 'Learning & Growth',
    description: 'Investing in my education and skills',
    category: 'education',
    isPublic: true,
    createdAt: '2024-03-01',
    totalValue: 1500,
    contributedValue: 400,
    items: [
      {
        id: '7',
        name: 'UX Design Bootcamp',
        description: 'Career advancement course',
        price: 1200,
        contributedAmount: 300,
        image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400',
        priority: 'high',
        purchased: false
      },
      {
        id: '8',
        name: 'iPad Pro for Design',
        description: 'Digital design and note-taking',
        price: 300,
        contributedAmount: 100,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
        priority: 'medium',
        purchased: false
      }
    ],
    contributors: [
      { name: 'Family', amount: 250, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Family&backgroundColor=86efac,4ade80,22d3ee' },
      { name: 'Mentor', amount: 150, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mentor&backgroundColor=38bdf8,0ea5e9,06b6d4' }
    ]
  },
  {
    id: '5',
    title: 'Fashion Wardrobe',
    description: 'Building a sustainable and stylish wardrobe',
    category: 'fashion',
    isPublic: true,
    createdAt: '2024-02-20',
    totalValue: 2000,
    contributedValue: 600,
    items: [
      {
        id: '9',
        name: 'Designer Handbag',
        description: 'Classic investment piece',
        price: 1200,
        contributedAmount: 400,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        priority: 'high',
        purchased: false
      },
      {
        id: '10',
        name: 'Sustainable Clothing Set',
        description: 'Ethical fashion pieces',
        price: 800,
        contributedAmount: 200,
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
        priority: 'medium',
        purchased: false
      }
    ],
    contributors: [
      { name: 'Sister', amount: 300, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sister&backgroundColor=d1d4f9,c084fc,fde68a' },
      { name: 'Friends', amount: 300, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Friends&backgroundColor=fb7185,86efac,fbbf24' }
    ]
  }
];

export const mockCategories = [
  { id: 'dreams', name: 'Dreams', icon: '✨', color: '#ffd93d', featured: true, popular: true },
  { id: 'birthday', name: 'Birthday', icon: '🎂', color: '#ff6b6b' },
  { id: 'holiday', name: 'Holiday', icon: '🎄', color: '#4ecdc4' },
  { id: 'travel', name: 'Travel', icon: '✈️', color: '#45b7d1' },
  { id: 'gadgets', name: 'Gadgets', icon: '📱', color: '#96ceb4' },
  { id: 'books', name: 'Books', icon: '📚', color: '#feca57' },
  { id: 'sports', name: 'Sports', icon: '⚽', color: '#ff9ff3' },
  { id: 'beauty', name: 'Beauty', icon: '💄', color: '#ff8fab' },
  { id: 'education', name: 'Education', icon: '🎓', color: '#74c0fc' },
  { id: 'fashion', name: 'Fashion', icon: '👗', color: '#da77f2' }
];

export const mockAnalytics = {
  totalWishlists: 5,
  totalContributions: 15,
  totalAmountReceived: 1120,
  mostPopularCategory: 'birthday',
  recentActivity: [
    { user: 'Anna', action: 'contributed $50 to Birthday Wishlist', time: '2 hours ago' },
    { user: 'John', action: 'shared your Travel Dreams wishlist', time: '1 day ago' },
    { user: 'Maria', action: 'contributed $25 to Birthday Wishlist', time: '3 days ago' }
  ]
};

export const mockChats = [
  {
    id: '1',
    participant: { name: 'Anna', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna' },
    lastMessage: 'Thanks for contributing to my wishlist!',
    timestamp: '2 min ago',
    unread: 2,
    messages: [
      { id: '1', sender: 'Anna', message: 'Hi! I saw your wishlist', timestamp: '10:30 AM', isMe: false },
      { id: '2', sender: 'me', message: 'Thanks for checking it out!', timestamp: '10:32 AM', isMe: true },
      { id: '3', sender: 'Anna', message: 'Just contributed to your MacBook fund!', timestamp: '10:35 AM', isMe: false }
    ]
  },
  {
    id: '2',
    participant: { name: 'John', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    lastMessage: 'Good luck with your travel plans!',
    timestamp: '1 hour ago',
    unread: 0,
    messages: [
      { id: '4', sender: 'John', message: 'Japan looks amazing!', timestamp: '9:15 AM', isMe: false },
      { id: '5', sender: 'me', message: 'Yes, I can\'t wait to go!', timestamp: '9:20 AM', isMe: true }
    ]
  }
];