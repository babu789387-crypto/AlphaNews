"use server";

import { autoSummarizeNews } from "@/ai/flows/auto-summarize-news";
import { z } from "zod";

const ArticleSchema = z.object({
  content: z.string().min(1, "Content is required."),
});

type State = {
  summary?: string;
  error?: string;
};

export async function summarizeArticleAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = ArticleSchema.safeParse({
    content: formData.get("content"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.content?.[0],
    };
  }

  const { content } = validatedFields.data;

  if (content.split(" ").filter(Boolean).length <= 90) {
    return { summary: "Content is less than 90 words, no summary needed." };
  }

  try {
    const result = await autoSummarizeNews({ articleContent: content });
    return { summary: result.summary };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { error: `Failed to summarize: ${errorMessage}` };
  }
}
