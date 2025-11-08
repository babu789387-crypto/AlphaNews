export type MediaAspectRatio = 'portrait' | 'landscape' | 'square';

export type NewsArticle = {
  id: string;
  source: string;
  author: string;
  title: string;
  content: string;
  summary?: string;
  url: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  mediaAspectRatio: MediaAspectRatio;
  publishedAt: string;
  likes: number;
  comments: number;
};

export type UserRole = 'Guest' | 'Subscriber' | 'Reporter' | 'Editor' | 'Admin';

export type User = {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: UserRole;
};

export type RssFeed = {
    id: string;
    name: string;
    url: string;
    lastFetched: string;
};
