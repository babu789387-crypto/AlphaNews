'use server';
/**
 * @fileOverview Implements the AI auto-summarization of news articles longer than 90 words.
 *
 * - autoSummarizeNews - A function that summarizes the news article.
 * - AutoSummarizeNewsInput - The input type for the autoSummarizeNews function.
 * - AutoSummarizeNewsOutput - The return type for the autoSummarizeNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoSummarizeNewsInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the news article to be summarized.'),
});
export type AutoSummarizeNewsInput = z.infer<typeof AutoSummarizeNewsInputSchema>;

const AutoSummarizeNewsOutputSchema = z.object({
  summary: z.string().describe('The summarized content of the news article.'),
});
export type AutoSummarizeNewsOutput = z.infer<typeof AutoSummarizeNewsOutputSchema>;

export async function autoSummarizeNews(input: AutoSummarizeNewsInput): Promise<AutoSummarizeNewsOutput> {
  return autoSummarizeNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autoSummarizeNewsPrompt',
  input: {schema: AutoSummarizeNewsInputSchema},
  output: {schema: AutoSummarizeNewsOutputSchema},
  prompt: `Summarize the following news article in a concise manner:\n\n{{{articleContent}}}`,
});

const autoSummarizeNewsFlow = ai.defineFlow(
  {
    name: 'autoSummarizeNewsFlow',
    inputSchema: AutoSummarizeNewsInputSchema,
    outputSchema: AutoSummarizeNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
