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
  }
];

export const mockCategories = [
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