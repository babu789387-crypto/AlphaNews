"use client";

import { useFormState, useFormStatus } from "react-dom";
import { summarizeArticleAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Summarizing..." : "Summarize Content"}
    </Button>
  );
}

export default function AddArticlePage() {
  const initialState = { summary: "", error: "" };
  const [state, dispatch] = useFormState(summarizeArticleAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state.error, toast]);


  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Add New Article & Test Summarizer</h1>
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle>Article Content</CardTitle>
            <CardDescription>
              Enter the full content of the article below. If it exceeds 90 words, an AI-powered summary will be generated.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="content">Full Content</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Paste the full article content here..."
                className="min-h-[200px] font-code"
                required
              />
            </div>
            {state.summary && (
              <div className="space-y-2 rounded-lg border bg-secondary/50 p-4">
                <Label>AI Generated Summary</Label>
                <p className="text-sm text-muted-foreground">{state.summary}</p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
