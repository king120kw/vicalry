
"use client";

import { useState, useTransition, useCallback, useRef, useEffect } from "react";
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
import { ArrowLeft, RefreshCw, Loader2, Camera } from "lucide-react";
import { useRouter } from "next/navigation";
import BarcodeScanner from "@/components/barcode-scanner";
import Image from "next/image";
import { BrowserMultiFormatReader } from "@zxing/library";
import { cn } from "@/lib/utils";

// Mock product data
const MOCK_PRODUCT_DATA: { [key: string]: any } = {
  "8901058843224": {
    name: "Sugary Cereal",
    brand: "BrandName",
    calories: 400,
    imageUrl: "https://picsum.photos/seed/cereal/400",
    imageHint: "cereal box",
    nutrition: "High in sugar, low in fiber.",
    category: "Food",
  },
  "default": {
    name: "Unknown Product",
    brand: "Unknown",
    calories: 0,
    imageUrl: "https://picsum.photos/seed/unknown/400",
    imageHint: "product package",
    nutrition: "Could not retrieve nutritional information.",
    category: "Unknown",
  }
};

type Product = {
  name: string;
  brand: string;
  calories: number;
  imageUrl: string;
  imageHint: string;
  nutrition: string;
  category: string;
};

export default function ScanProductPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleProductFetch = (barcode: string) => {
    setIsProcessing(true);
    toast({ title: "Barcode Detected!", description: "Identifying product..." });

    // Simulate network delay
    setTimeout(() => {
        const fetchedProduct = MOCK_PRODUCT_DATA[barcode] || MOCK_PRODUCT_DATA.default;
        setProduct(fetchedProduct);
        setIsProcessing(false);
        toast({ title: "Product Found!", description: fetchedProduct.name });
    }, 1500);
  }

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current || !isCameraReady) {
        toast({ variant: 'destructive', title: 'Camera not ready', description: 'Please wait for the camera feed to load.' });
        return;
    }
    
    setIsProcessing(true);

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');

    if (!context) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not get canvas context.' });
        setIsProcessing(false);
        return;
    }
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const codeReader = new BrowserMultiFormatReader();
    try {
        const result = await codeReader.decodeFromCanvas(canvas);
        handleProductFetch(result.getText());
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Scan Failed",
            description: "No barcode detected. Please try again.",
        });
        setIsProcessing(false);
    }
  };

  const handleScanAgain = () => {
    setProduct(null);
    setIsProcessing(false);
  };

  const handleAddToDay = () => {
    if (!product) return;
    toast({
        title: "Product Added!",
        description: `${product.name} has been added to your daily log.`
    });
    router.push('/dashboard');
  }

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <header className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-center bg-gradient-to-b from-black/70 to-transparent">
        <Button variant="ghost" size="icon" className="bg-black/50 rounded-full hover:bg-black/70" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold">Scan Product</h1>
        <div className="w-10" />
      </header>
      
      <main className="w-full max-w-lg mx-auto flex-1 flex flex-col justify-center items-center">
        {!product && (
             <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <BarcodeScanner 
                    videoRef={videoRef}
                    onReady={() => setIsCameraReady(true)}
                />
                <canvas ref={canvasRef} className="hidden" />
             </div>
        )}
        
        {product && !isProcessing && (
             <Card className="bg-card/90 backdrop-blur-sm text-card-foreground">
                <CardHeader>
                    <CardTitle>Product Found!</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                       <div className="flex items-center gap-4">
                           <Image 
                                src={product.imageUrl} 
                                alt={product.name} 
                                width={100} 
                                height={100} 
                                className="rounded-lg object-cover bg-white p-1"
                                data-ai-hint={product.imageHint}
                           />
                           <div className="flex-1">
                                <p className="text-sm font-bold text-primary">{product.category}</p>
                                <p className="text-xl font-bold">{product.name}</p>
                                <p className="text-muted-foreground">{product.brand}</p>
                                <p className="text-primary font-semibold text-lg">{product.calories} kcal</p>
                           </div>
                       </div>
                       <CardDescription className="pt-2">{product.nutrition}</CardDescription>
                       <p className="text-xs text-center text-muted-foreground pt-2">AI-generated summary: This product appears to be suitable for your daily target.</p>
                    </div>
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-3">
                    <Button className="w-full" onClick={handleAddToDay}>Add to Day</Button>
                    <Button variant="outline" className="w-full" onClick={handleScanAgain}>
                        <RefreshCw className="mr-2 h-4 w-4"/>
                        Scan Again
                    </Button>
                </CardFooter>
            </Card>
        )}
      </main>

      {!product && (
        <footer className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-center">
            <div className="flex flex-col items-center gap-4">
                <p className="text-white text-center font-medium bg-black/50 px-4 py-2 rounded-full">Align the barcode in frame and tap to scan</p>
                <Button
                    size="lg"
                    className="rounded-full w-20 h-20 border-4 border-white bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    onClick={handleCapture}
                    disabled={isProcessing || !isCameraReady}
                    aria-label="Capture barcode"
                >
                    {isProcessing ? <Loader2 className="h-8 w-8 text-white animate-spin" /> : <Camera className="h-8 w-8 text-white" />}
                </Button>
            </div>
        </footer>
      )}
    </div>
  );
}
