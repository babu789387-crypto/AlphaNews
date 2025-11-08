import type { NewsArticle, User, RssFeed } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    source: 'Tech Today',
    author: 'Alex Johnson',
    title: 'The Future of AI: What to Expect in the Next Decade',
    content: 'Artificial intelligence is evolving at an unprecedented pace. From autonomous vehicles to personalized medicine, the applications are endless. This article explores the potential breakthroughs and ethical challenges that lie ahead. Experts predict that within the next ten years, AI will be seamlessly integrated into our daily lives, performing tasks that are currently unimaginable. The development of general AI, or AGI, remains a distant but fascinating goal for many researchers in the field. We are standing on the cusp of a new technological revolution, one that promises to reshape society in fundamental ways and redefine what it means to be human in the 21st century.',
    summary: 'AI is advancing rapidly, with major breakthroughs in autonomous systems and medicine expected in the next decade, raising both excitement and ethical questions.',
    url: '#',
    mediaUrl: getImage('news-1'),
    mediaType: 'image',
    mediaAspectRatio: 'landscape',
    publishedAt: '2024-07-29T10:00:00Z',
    likes: 1200,
    comments: 45,
  },
  {
    id: '2',
    source: 'Politics Now',
    author: 'Maria Garcia',
    title: 'Global Leaders Summit Addresses Climate Change Urgently',
    content: 'In a landmark summit, world leaders gathered to discuss and commit to new, more aggressive targets for reducing carbon emissions. The conference, marked by intense negotiations, concluded with a historic agreement aimed at limiting global warming to 1.5 degrees Celsius above pre-industrial levels. This is a very long piece of content designed to trigger the summarization feature. It goes on and on about the various policy decisions and the impact they might have on global economies. The writing is intentionally verbose to meet the word count requirement of over ninety words, ensuring that the automatic summarization AI will be activated. The discussions were heated, but a consensus was reached in the final hours, much to the relief of climate activists worldwide who had been protesting outside the venue throughout the week.',
    url: '#',
    mediaUrl: getImage('news-2'),
    mediaType: 'image',
    mediaAspectRatio: 'portrait',
    publishedAt: '2024-07-29T12:30:00Z',
    likes: 3400,
    comments: 213,
  },
  {
    id: '3',
    source: 'Auto Innovations',
    author: 'Kenji Tanaka',
    title: 'The Revolution of Electric Vehicles is Here',
    content: 'Electric vehicles (EVs) are no longer a niche market. With major automakers shifting their focus towards electrification, the variety and affordability of EVs are increasing. This article covers the latest models and the future of battery technology.',
    url: '#',
    mediaUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    mediaType: 'video',
    mediaAspectRatio: 'landscape',
    publishedAt: '2024-07-28T18:00:00Z',
    likes: 560,
    comments: 88,
  },
    {
    id: '4',
    source: 'Finance Weekly',
    author: 'Sarah Chen',
    title: 'Navigating the Volatile Stock Market in 2024',
    content: 'Investors face a challenging environment with rising inflation and geopolitical tensions. This analysis provides insights into diversification strategies and identifies sectors that may show resilience in the current economic climate. This is a very long piece of content designed to trigger the summarization feature. It goes on and on about the various financial instruments and the impact they might have on personal portfolios. The writing is intentionally verbose to meet the word count requirement of over ninety words, ensuring that the automatic summarization AI will be activated. Market analysts are cautiously optimistic, but advise retail investors to proceed with caution and consult with financial advisors before making significant moves.',
    url: '#',
    mediaUrl: getImage('news-4'),
    mediaType: 'image',
    mediaAspectRatio: 'landscape',
    publishedAt: '2024-07-29T09:00:00Z',
    likes: 890,
    comments: 120,
  },
    {
    id: '5',
    source: 'Sports World',
    author: 'David Miller',
    title: 'Underdog Team Clinches Championship in Stunning Final',
    content: 'In a thrilling conclusion to the season, the Tigers defeated the Giants in a nail-biting final match. The victory marks the culmination of a Cinderella story for the team, who were ranked last at the start of the season. This is a very long piece of content designed to trigger the summarization feature. It goes on and on about the various plays and the impact they had on the game. The writing is intentionally verbose to meet the word count requirement of over ninety words, ensuring that the automatic summarization AI will be activated. The final moments of the game will be remembered for years to come as one of the greatest upsets in the history of the sport.',
    url: '#',
    mediaUrl: getImage('news-5'),
    mediaType: 'image',
    mediaAspectRatio: 'portrait',
    publishedAt: '2024-07-28T22:00:00Z',
    likes: 2100,
    comments: 350,
  },
];

export const users: User[] = [
    { id: '1', name: 'Admin User', email: 'admin@alfa.news', avatar: getImage('user-avatar-1'), role: 'Admin' },
    { id: '2', name: 'Editor User', email: 'editor@alfa.news', avatar: getImage('user-avatar-2'), role: 'Editor' },
    { id: '3', name: 'Reporter User', email: 'reporter@alfa.news', avatar: getImage('user-avatar-3'), role: 'Reporter' },
    { id: '4', name: 'Subscriber User', email: 'subscriber@example.com', avatar: getImage('user-avatar-4'), role: 'Subscriber' },
];

export const rssFeeds: RssFeed[] = [
    { id: '1', name: 'TechCrunch', url: 'https://techcrunch.com/feed/', lastFetched: '2024-07-29T13:00:00Z' },
    { id: '2', name: 'BBC News', url: 'http://feeds.bbci.co.uk/news/rss.xml', lastFetched: '2024-07-29T13:00:00Z' },
    { id: '3', name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', lastFetched: '2024-07-29T13:00:00Z' },
    { id: '4', name: 'Wired', url: 'https://www.wired.com/feed/rss', lastFetched: '2024-07-29T12:00:00Z' },
];
