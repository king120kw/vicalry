
"use client";

import { useState, useTransition, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  analyzeFoodFromCamera,
  AnalyzeFoodFromCameraOutput,
} from "@/ai/flows/analyze-food-from-camera";
import { ThumbsUp, Camera, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ScanFoodPage() {
  const [analysis, setAnalysis] = useState<AnalyzeFoodFromCameraOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [shutterEffect, setShutterEffect] = useState(false);
  const router = useRouter();

  // Use a ref to hold the stream object to prevent it from being reinstantiated on re-renders
  const streamRef = useRef<MediaStream | null>(null);

  const cleanupStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  const getCameraPermission = useCallback(async () => {
    // Clean up any existing stream before asking for a new one
    cleanupStream();
    setHasCameraPermission(undefined);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.error("Camera not supported on this browser.");
      setHasCameraPermission(false);
      toast({
        variant: "destructive",
        title: "Camera Not Supported",
        description: "Your browser does not support camera access.",
      });
      return;
    }
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream; // Store the stream in the ref
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        // The play() call is crucial and returns a promise.
        // We'll let the video element's autoPlay prop handle it,
        // but can call it defensively.
        videoRef.current.play().catch(console.error);
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      setHasCameraPermission(false);
      toast({
        variant: "destructive",
        title: "Camera Access Denied",
        description: "Please enable camera permissions in your browser settings.",
      });
    }
  }, [toast, cleanupStream]);
  
  useEffect(() => {
    getCameraPermission();

    // The return function of useEffect is the cleanup function
    return () => {
      cleanupStream();
    };
  }, [getCameraPermission, cleanupStream]);

  const processImage = useCallback((dataUri: string) => {
    setAnalysis(null);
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
        // On failure, reset to the live camera view
        setCapturedImage(null);
        setAnalysis(null);
        videoRef.current?.play().catch(console.error);
      }
    });
  }, [toast]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current && videoRef.current.readyState >= 3) { // readyState check
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        video.pause(); // Pause the stream
        const dataUri = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUri);
        setShutterEffect(true);
        setTimeout(() => setShutterEffect(false), 200); // Shutter animation
        processImage(dataUri);
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setCapturedImage(dataUri);
        cleanupStream(); // Stop camera stream if a file is uploaded
        processImage(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetState = () => {
    setCapturedImage(null);
    setAnalysis(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Re-enable the camera if it was permitted
    if (hasCameraPermission) {
      getCameraPermission();
    }
  };


  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <header className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-center">
         <Button variant="ghost" size="icon" className="bg-black/50 rounded-full hover:bg-black/70" onClick={() => router.back()}>
            <X />
        </Button>
         <Button variant="ghost" className="bg-black/50 rounded-full hover:bg-black/70" onClick={() => fileInputRef.current?.click()}>
            <ImageIcon className="mr-2 h-4 w-4"/>
            Browse
        </Button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
      </header>

      <main className="w-full h-full flex-1 flex items-center justify-center">
        <div className="relative w-full h-full">
          
          <video
              ref={videoRef}
              className={cn("w-full h-full object-cover", capturedImage ? 'hidden' : 'block')}
              autoPlay
              playsInline
              muted
          />
          
          {hasCameraPermission === undefined && !capturedImage && (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black">
                <Loader2 className="h-10 w-10 animate-spin mb-4"/>
                <p>Requesting camera access...</p>
            </div>
          )}

          {hasCameraPermission === false && !capturedImage && (
              <div className="absolute inset-0 flex items-center justify-center p-4 bg-black">
                  <Alert variant="destructive">
                      <AlertTitle>Camera Access Required</AlertTitle>
                      <AlertDescription>
                          Please allow camera access to use this feature. You can still upload an image using the 'Browse' button.
                      </AlertDescription>
                  </Alert>
              </div>
          )}

          {capturedImage && (
              <img src={capturedImage} alt="Captured food" className="w-full h-full object-contain" />
          )}

          <canvas ref={canvasRef} className="hidden" />
          <div className={cn("absolute inset-0 bg-black shutter-effect", shutterEffect && "active")} />
        </div>
      </main>


      <footer className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-center">
         {!analysis && !isPending && !capturedImage && (
             <div className="flex flex-col items-center gap-4">
                 <p className="text-white text-center font-medium">Position the food in the frame and tap to scan.</p>
                 <Button
                    size="lg"
                    className="rounded-full w-20 h-20 border-4 border-white bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    onClick={handleCapture}
                    disabled={hasCameraPermission !== true}
                    aria-label="Capture photo"
                >
                    <Camera className="h-8 w-8 text-white" />
                </Button>
             </div>
         )}
        
        {(isPending || analysis) && (
            <Card className="w-full max-w-md bg-card/90 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>{isPending ? "Analyzing..." : "Analysis Result"}</CardTitle>
                </CardHeader>
                <CardContent>
                {isPending ? (
                    <div className="space-y-4 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 animate-spin text-primary"/>
                        <p className="text-muted-foreground">Identifying your meal...</p>
                    </div>
                    ) : analysis ? (
                    <div className="space-y-4">
                       <div>
                            <p className="text-2xl font-bold">{analysis.foodName}</p>
                            <p className="text-primary font-bold text-lg">{analysis.calories} kcal</p>
                       </div>
                       <p className="text-sm text-muted-foreground">{analysis.nutritionInformation}</p>

                       <div className={cn("p-3 rounded-lg flex items-center gap-3", analysis.suitable ? 'bg-primary/10' : 'bg-destructive/10')}>
                           <ThumbsUp className={cn("h-5 w-5", analysis.suitable ? 'text-primary' : 'text-destructive')} />
                           <p className="font-semibold text-sm">{analysis.suitable ? "This food looks suitable for your diet." : "This food may not be suitable for your diet."}</p>
                       </div>
                    </div>
                ) : null}
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-3">
                    <Button className="w-full" onClick={() => router.push(`/food/${analysis?.foodName || '1'}`)} disabled={isPending || !analysis}>Add to Day</Button>
                    <Button variant="outline" className="w-full" onClick={resetState}>Scan Again</Button>
                </CardFooter>
            </Card>
        )}
      </footer>

    </div>
  );
}

    