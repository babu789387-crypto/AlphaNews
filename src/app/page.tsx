import NewsFeed from "@/components/news/news-feed";
import { newsArticles } from "@/lib/data";

export default function Home() {
  return <NewsFeed articles={newsArticles} />;
}
