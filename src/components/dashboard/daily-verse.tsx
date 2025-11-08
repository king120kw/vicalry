"use client";

import { useState, useTransition } from "react";
import { BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  generateDailySpiritualVerse,
  GenerateDailySpiritualVerseOutput,
} from "@/ai/flows/generate-daily-spiritual-verse";

export default function DailyVerse() {
  const [verse, setVerse] = useState<GenerateDailySpiritualVerseOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateVerse = () => {
    startTransition(async () => {
      // In a real app, these would come from user data
      const input = {
        userGoals: "improve patience, increase gratitude",
        userProgress: "consistent prayer, mindful eating",
        userMood: "hopeful",
      };
      const result = await generateDailySpiritualVerse(input);
      if (result) {
        setVerse(result);
      } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not generate a verse. Please try again.",
        });
      }
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          Spiritual Wellness
        </CardTitle>
        <CardDescription>
          Your daily dose of inspiration and guidance.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {isPending ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : verse ? (
          <div className="space-y-4">
            <blockquote className="border-l-4 border-primary pl-4">
              <p className="text-lg font-medium italic">"{verse.verse}"</p>
            </blockquote>
            <p className="text-right font-semibold text-primary">
              - {verse.source}
            </p>
            <div>
              <h4 className="font-semibold">Relevance for you:</h4>
              <p className="text-muted-foreground">
                {verse.relevanceExplanation}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-full">
            <BookOpen className="h-12 w-12 mb-4" />
            <p>Click the button to receive your personalized verse for today.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateVerse} disabled={isPending} className="w-full">
          {isPending ? "Generating..." : "Get Today's Verse"}
        </Button>
      </CardFooter>
    </Card>
  );
}
