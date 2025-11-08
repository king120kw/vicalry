"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  analyzeFoodFromCamera,
  AnalyzeFoodFromCameraOutput,
} from "@/ai/flows/analyze-food-from-camera";
import { ThumbsUp, Lightbulb, Camera, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ScanFoodPage() {
  const [analysis, setAnalysis] = useState<AnalyzeFoodFromCameraOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const router = useRouter();


  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description:
            "Please enable camera permissions in your browser settings.",
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUri);
        
        startTransition(async () => {
          try {
            const result = await analyzeFoodFromCamera({ photoDataUri: dataUri });
            if (result) {
              setAnalysis(result);
            } else {
              throw new Error("Analysis failed to return a result.");
            }
          } catch (error) {
            console.error(error);
            toast({
              variant: "destructive",
              title: "Analysis Failed",
              description: "Could not analyze the image. Please try again.",
            });
          }
        });
      }
    }
  };


  return (
    <div className="relative min-h-screen bg-black">
      <div className="absolute top-6 left-6 z-20">
         <Button variant="ghost" size="icon" className="bg-white/50 rounded-full" onClick={() => router.back()}>
            <X />
        </Button>
      </div>

       <div className="absolute top-6 right-6 z-20">
         <Button variant="ghost" className="bg-white/50 rounded-full">
            Browse
        </Button>
      </div>

      {!capturedImage && (
         <div className="relative w-full h-full">
            {hasCameraPermission === undefined && <Skeleton className="w-full h-full" />}
            {hasCameraPermission === false && (
                <div className="absolute inset-0 flex items-center justify-center text-white p-4">
                     <Alert variant="destructive">
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>
                            Please allow camera access to use this feature.
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                playsInline
                muted
            />
            <canvas ref={canvasRef} className="hidden" />
         </div>
      )}

      {capturedImage && (
        <img src={capturedImage} alt="Captured food" className="w-full h-full object-cover" />
      )}


      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
         {!analysis && !isPending && (
             <div className="flex flex-col items-center">
                 <Button
                    size="lg"
                    className="rounded-full w-20 h-20 border-4 border-white bg-transparent hover:bg-white/20"
                    onClick={handleCapture}
                    disabled={!hasCameraPermission || isPending}
                >
                    <Camera className="h-8 w-8 text-white" />
                </Button>
                <p className="text-white mt-4 text-center">Position the food in the frame and tap to scan.</p>
             </div>
         )}
        
        {(isPending || analysis) && (
            <Card>
                <CardHeader>
                    <CardTitle>{isPending ? "Analyzing..." : "Analysis Result"}</CardTitle>
                </CardHeader>
                <CardContent>
                {isPending ? (
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    ) : analysis ? (
                    <div className="space-y-4">
                       <div>
                            <p className="text-xl font-bold">{analysis.foodName}</p>
                            <p className="text-primary font-semibold">{analysis.calories} kcal</p>
                       </div>
                       <p className="text-sm text-muted-foreground">{analysis.nutritionInformation}</p>

                       <div className={`p-4 rounded-lg flex items-center gap-4 ${analysis.suitable ? 'bg-primary/10' : 'bg-destructive/10'}`}>
                           <ThumbsUp className={`h-6 w-6 ${analysis.suitable ? 'text-primary' : 'text-destructive'}`} />
                           <p className="font-semibold">{analysis.suitable ? "This food is suitable for your diet." : "This food may not be suitable for your diet."}</p>
                       </div>
                    </div>
                ) : null}
                </CardContent>
                <CardFooter className="gap-4">
                    <Button className="w-full" onClick={() => router.push(`/food/${analysis?.foodName || '1'}`)} disabled={isPending || !analysis}>View Details</Button>
                    <Button variant="outline" className="w-full" onClick={() => { setCapturedImage(null); setAnalysis(null); }}>Scan Again</Button>
                </CardFooter>
            </Card>
        )}
      </div>

    </div>
  );
}
