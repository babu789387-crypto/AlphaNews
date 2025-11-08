"use client";

import type { NewsArticle } from "@/types";
import NewsCard from "./news-card";

interface NewsFeedProps {
  articles: NewsArticle[];
}

export default function NewsFeed({ articles }: NewsFeedProps) {
  return (
    <main className="h-screen w-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
      {articles.map((article) => (
        <section
          key={article.id}
          className="h-screen w-screen snap-start relative flex items-center justify-center bg-black"
        >
          <NewsCard article={article} />
        </section>
      ))}
    </main>
  );
}
