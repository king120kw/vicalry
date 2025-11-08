"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  recommendHealthierAlternatives,
  RecommendHealthierAlternativesOutput,
} from "@/ai/flows/recommend-healthier-alternatives";
import { ThumbsUp, Lightbulb, ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  productName: z.string().min(2, "Product name is required."),
  nutritionFacts: z.string().min(10, "Nutrition facts are required."),
});

export default function ScanProductPage() {
  const [recommendations, setRecommendations] =
    useState<RecommendHealthierAlternativesOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: "",
      nutritionFacts: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      try {
        const result = await recommendHealthierAlternatives(values);
        if (result && result.healthierAlternatives) {
          setRecommendations(result);
        } else {
          throw new Error("No alternatives found.");
        }
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Recommendation Failed",
          description:
            "Could not get recommendations. Please check your input and try again.",
        });
      }
    });
  }

  return (
    <div className="p-4">
       <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold">
          Find Alternatives
        </h1>
        <div className="w-10" />
      </div>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Enter Product Details</CardTitle>
            <CardDescription>
              Input the product name and nutrition facts to find healthier
              options.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="productName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'Sugary Cereal'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutritionFacts"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nutrition Facts</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'Calories: 400, Sugar: 25g, Fat: 10g...'"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Finding..." : "Find Alternatives"}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>
              Our AI suggests these healthier choices.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isPending ? (
              <>
                <div className="flex items-start space-x-4 rounded-md border p-4">
                  <Skeleton className="mt-1 h-5 w-5" />
                  <div className="space-y-1 flex-1">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
                <div className="flex items-start space-x-4 rounded-md border p-4">
                  <Skeleton className="mt-1 h-5 w-5" />
                  <div className="space-y-1 flex-1">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
              </>
            ) : recommendations && recommendations.healthierAlternatives.length > 0 ? (
              recommendations.healthierAlternatives.map((alt, index) => (
                <div key={index} className="flex items-start space-x-4 rounded-md border p-4">
                  <ThumbsUp className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">{alt.name}</h4>
                    <p className="text-sm text-muted-foreground">{alt.reason}</p>
                  </div>
                </div>
              ))
            ) : (
                <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-full min-h-[200px]">
                    <Lightbulb className="h-12 w-12 mb-4" />
                    <p>Recommendations will appear here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
