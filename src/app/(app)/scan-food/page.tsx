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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import {
  analyzeFoodFromCamera,
  AnalyzeFoodFromCameraOutput,
} from "@/ai/flows/analyze-food-from-camera";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Camera, Upload, Video, VideoOff } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ScanFoodPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzeFoodFromCameraOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTab, setActiveTab] = useState("camera");

  useEffect(() => {
    if (activeTab === "camera") {
      const getCameraPermission = async () => {
        if (!navigator.mediaDevices) {
            setHasCameraPermission(false);
            console.warn("Media devices not supported");
            return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      };
      getCameraPermission();
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
     return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    };
  }, [activeTab]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setAnalysis(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };
  
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/png');
        setPreview(dataUri);
        setAnalysis(null);
      }
    }
  };


  const handleAnalysis = () => {
    if (!preview) {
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
  
  const CameraView = () => (
    <div className="space-y-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-4 border-muted bg-muted">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
        {hasCameraPermission === false && (
           <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
             <VideoOff className="h-12 w-12 text-muted-foreground" />
             <p className="text-muted-foreground mt-2">Camera access is disabled.</p>
           </div>
        )}
      </div>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      {hasCameraPermission === false && (
          <Alert variant="destructive">
              <AlertTitle>Camera Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera access in your browser settings to use this feature.
              </AlertDescription>
          </Alert>
      )}
      <Button onClick={handleCapture} disabled={!hasCameraPermission} className="w-full" size="lg">
        <Camera className="mr-2 h-5 w-5" />
        Capture Photo
      </Button>
    </div>
  );

  const UploadView = () => (
     <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="picture">Picture</Label>
        <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} />
      </div>
  );


  return (
    <>
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">
          AI Food Scanner
        </h1>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Your Meal</CardTitle>
            <CardDescription>
              Use your camera or upload a picture of your food.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="camera"><Video className="mr-2 h-4 w-4"/>Camera</TabsTrigger>
                <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4"/>Upload</TabsTrigger>
              </TabsList>
               <TabsContent value="camera" className="pt-4"><CameraView/></TabsContent>
               <TabsContent value="upload" className="pt-4"><UploadView/></TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Analysis Results</CardTitle>
            <CardDescription>
              Review the nutritional information and AI insights.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
            
            {isPending ? (
              <div className="space-y-2">
                <Skeleton className="h-6 w-2/4" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : analysis ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold font-headline text-primary">{analysis.foodName}</h3>
                    <Badge variant={analysis.suitable ? "default" : "destructive"} className={`bg-opacity-20 ${analysis.suitable ? 'bg-primary text-primary' : 'bg-destructive text-destructive'}`}>
                        {analysis.suitable ? (
                            <CheckCircle className="mr-2 h-4 w-4"/>
                        ) : (
                            <XCircle className="mr-2 h-4 w-4"/>
                        )}
                        {analysis.suitable ? "Suitable" : "Not Ideal"}
                    </Badge>
                </div>
                <div>
                  <p className="text-3xl font-bold">{analysis.calories}
                  <span className="text-base font-normal text-muted-foreground"> kcal</span></p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Nutrition Details:</h4>
                  <p className="text-sm text-muted-foreground">
                    {analysis.nutritionInformation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground pt-4">
                <p>Analysis results will be displayed after you submit an image.</p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalysis} disabled={isPending || !preview} className="w-full" size="lg">
              {isPending ? "Analyzing..." : "Analyze Food"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
