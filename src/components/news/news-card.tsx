import type { NewsArticle } from "@/types";
import Image from "next/image";
import VideoPlayer from "./video-player";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2 } from "lucide-react";

interface NewsCardProps {
  article: NewsArticle;
}

function formatNumber(num: number) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num;
}

export default function NewsCard({ article }: NewsCardProps) {
  const displaySummary = article.summary || article.content;

  return (
    <div className="absolute inset-0">
      {article.mediaType === "image" ? (
        <Image
          src={article.mediaUrl}
          alt={article.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority={article.id === '1'}
          data-ai-hint="news background"
        />
      ) : (
        <VideoPlayer src={article.mediaUrl} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex justify-between items-end">
        <div className="max-w-[calc(100%-6rem)] space-y-3">
          <p className="font-semibold text-sm">
            {article.source} &middot; {article.author}
          </p>
          <h1 className="text-2xl font-bold leading-tight font-headline">
            {article.title}
          </h1>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            {displaySummary.length > 150 ? `${displaySummary.substring(0, 150)}...` : displaySummary}
          </p>
        </div>
        <div className="flex flex-col space-y-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12">
                <div className="flex flex-col items-center">
                    <Heart className="h-7 w-7" />
                    <span className="text-xs font-bold">{formatNumber(article.likes)}</span>
                </div>
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12">
                <div className="flex flex-col items-center">
                    <MessageCircle className="h-7 w-7" />
                    <span className="text-xs font-bold">{formatNumber(article.comments)}</span>
                </div>
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12">
                <Share2 className="h-7 w-7" />
            </Button>
        </div>
      </div>
    </div>
  );
}
