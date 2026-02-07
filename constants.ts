import { Post, Story, User } from './types';

export const CURRENT_USER: User = {
  id: 'me',
  username: 'creative_mind',
  avatar: 'https://picsum.photos/id/64/200/200',
  isVerified: true
};

export const MOCK_USERS: User[] = [
  { id: '1', username: 'pixel_artist', avatar: 'https://picsum.photos/id/1011/200/200' },
  { id: '2', username: 'adventure_time', avatar: 'https://picsum.photos/id/1025/200/200' },
  { id: '3', username: 'foodie_chronicles', avatar: 'https://picsum.photos/id/1080/200/200', isVerified: true },
  { id: '4', username: 'urban_lens', avatar: 'https://picsum.photos/id/103/200/200' },
  { id: '5', username: 'design_daily', avatar: 'https://picsum.photos/id/1062/200/200' },
];

export const MOCK_STORIES: Story[] = MOCK_USERS.map((user, i) => ({
  id: `story-${user.id}`,
  user,
  hasUnseen: i % 2 === 0,
}));

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    user: MOCK_USERS[0],
    imageUrl: 'https://picsum.photos/id/237/800/800',
    caption: 'Nothing like a quiet morning with my best friend. 🐶 #doglife #peaceful',
    likes: 1240,
    comments: [
      { id: 'c1', username: 'adventure_time', text: 'So cute!' },
      { id: 'c2', username: 'urban_lens', text: 'Great shot!' }
    ],
    timestamp: '2h ago',
    isLiked: true,
  },
  {
    id: 'post-2',
    user: MOCK_USERS[2],
    imageUrl: 'https://picsum.photos/id/42/800/800',
    caption: 'Morning coffee routine is essential. ☕ What is your go-to brew?',
    likes: 856,
    comments: [
      { id: 'c3', username: 'pixel_artist', text: 'Pour over all the way!' }
    ],
    timestamp: '5h ago',
    isLiked: false,
  },
  {
    id: 'post-3',
    user: MOCK_USERS[3],
    imageUrl: 'https://picsum.photos/id/56/800/800',
    caption: 'City lights never sleep. 🌃 #nightphotography #cityscape',
    likes: 3421,
    comments: [],
    timestamp: '8h ago',
    isLiked: false,
  }
];
