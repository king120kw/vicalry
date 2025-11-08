"use client";

import { useState, useTransition } from "react";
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
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import {
  analyzeFoodFromCamera,
  AnalyzeFoodFromCameraOutput,
} from "@/ai/flows/analyze-food-from-camera";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Camera } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ScanFoodPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzeFoodFromCameraOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAnalysis(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalysis = () => {
    if (!file || !preview) {
      toast({
        variant: "destructive",
        title: "No image selected",
        description: "Please select an image of your food to analyze.",
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await analyzeFoodFromCamera({ photoDataUri: preview });
        if (result) {
          setAnalysis(result);
        } else {
          throw new Error("Analysis returned no result.");
        }
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: "Could not analyze the food image. Please try again.",
        });
      }
    });
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          AI Food Scanner
        </h1>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Your Meal</CardTitle>
            <CardDescription>
              Take a picture of your food and let our AI analyze it for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="picture">Picture</Label>
              <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} />
            </div>
            {preview && (
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                <Image src={preview} alt="Food preview" layout="fill" objectFit="cover" />
              </div>
            )}
             {!preview && (
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted flex flex-col items-center justify-center">
                <Camera className="h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground mt-2">Image preview will appear here</p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalysis} disabled={isPending || !preview}>
              {isPending ? "Analyzing..." : "Analyze Food"}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nutritional Analysis</CardTitle>
            <CardDescription>
              Here&apos;s what our AI found in your meal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <div className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : analysis ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold font-headline text-primary">{analysis.foodName}</h3>
                    <Badge variant={analysis.suitable ? "default" : "destructive"}>
                        {analysis.suitable ? (
                            <CheckCircle className="mr-2 h-4 w-4"/>
                        ) : (
                            <XCircle className="mr-2 h-4 w-4"/>
                        )}
                        {analysis.suitable ? "Suitable" : "Not Ideal"}
                    </Badge>
                </div>
                <div>
                  <p className="text-4xl font-bold text-accent">{analysis.calories}
                  <span className="text-lg font-normal text-muted-foreground"> kcal</span></p>
                  <p className="text-sm text-muted-foreground">Estimated calories</p>
                </div>
                <div>
                  <h4 className="font-semibold">Nutrition Details:</h4>
                  <p className="text-muted-foreground">
                    {analysis.nutritionInformation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-full min-h-[200px]">
                <p>Analysis results will be displayed here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
