
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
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
import { ArrowLeft, RefreshCw, Loader2, VideoOff } from "lucide-react";
import { useRouter } from "next/navigation";
import BarcodeScanner from "@/components/barcode-scanner";
import Image from "next/image";

const MOCK_PRODUCT_DATA: { [key: string]: any } = {
  "9556174802212": {
    name: "Quaker Instant Oatmeal",
    brand: "Quaker",
    calories: 150,
    imageUrl: "https://picsum.photos/seed/oats/400",
    imageHint: "oatmeal box",
    nutrition: "A good source of fiber and whole grains.",
    category: "Breakfast Food",
  },
  "8992761134007": {
    name: "Indomie Mi Goreng",
    brand: "Indomie",
    calories: 380,
    imageUrl: "https://picsum.photos/seed/noodles/400",
    imageHint: "instant noodles",
    nutrition: "High in sodium and carbohydrates.",
    category: "Instant Meal",
  },
  "030000018488": {
    name: "Coca-Cola Classic",
    brand: "Coca-Cola",
    calories: 140,
    imageUrl: "https://picsum.photos/seed/coke/400",
    imageHint: "soda can",
    nutrition: "High in sugar, zero nutritional value.",
    category: "Beverage",
  },
   "0737628064502": {
    name: "Lay's Classic Potato Chips",
    brand: "Lay's",
    calories: 160,
    imageUrl: "https://picsum.photos/seed/lays/400",
    imageHint: "potato chips bag",
    nutrition: "Classic, crispy and delicious.",
    category: "Snack",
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
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [isScannerActive, setIsScannerActive] = useState(true);
  
  const { toast } = useToast();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const enableCamera = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("Camera API not supported in this browser.");
        setHasCameraPermission(false);
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        streamRef.current = stream;
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.srcObject = stream;

          await new Promise<void>(resolve => {
            if (videoRef.current) {
                videoRef.current.onloadedmetadata = () => {
                    resolve();
                };
            }
          });

          await videoRef.current.play().catch(err => {
            console.warn("Auto-play blocked:", err);
            toast({
              variant: "destructive",
              title: "Camera Error",
              description: "Could not start camera. Please check permissions and try again."
            })
          });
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
    };

    if (isScannerActive) {
      enableCamera();
    } else {
      stopCamera();
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isScannerActive, toast, stopCamera]);


  const handleScan = useCallback((barcode: string) => {
    if (isProcessing || (scannedCode === barcode && product)) return;
    
    setIsScannerActive(false);
    setScannedCode(barcode);
    setIsProcessing(true);
    toast({ title: "Barcode Detected!", description: "Identifying product..." });
    stopCamera();

    setTimeout(() => {
      const fetchedProduct = MOCK_PRODUCT_DATA[barcode] || MOCK_PRODUCT_DATA.default;
      setProduct(fetchedProduct);
      setIsProcessing(false);
      if (fetchedProduct.name !== "Unknown Product") {
        toast({ title: "Product Found!", description: fetchedProduct.name });
      } else {
        toast({ variant: "destructive", title: "Product Not Found", description: "This barcode is not in our database." });
      }
    }, 1500);
  }, [isProcessing, scannedCode, toast, stopCamera, product]);
  
  const handleScanAgain = useCallback(() => {
    setProduct(null);
    setScannedCode(null);
    setIsProcessing(false);
    setIsScannerActive(true);
  }, []);

  const handleAddToDay = () => {
    if (!product) return;
    toast({
      title: "Product Added!",
      description: `${product.name} has been added to your daily log.`
    });
    router.push('/dashboard');
  };

  const showScannerView = !product && !isProcessing;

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
        <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            className={showScannerView ? "w-full h-full object-cover" : "hidden"}
            playsInline
            muted
            autoPlay
          />

          {hasCameraPermission === undefined && showScannerView && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
              <Loader2 className="h-10 w-10 animate-spin mb-4 text-white"/>
              <p className="text-white">Starting camera...</p>
            </div>
          )}

          {hasCameraPermission === false && showScannerView && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4">
              <VideoOff className="h-10 w-10 text-destructive mb-4" />
              <p className="text-destructive text-center font-semibold">Camera access denied.</p>
              <p className="text-muted-foreground text-xs text-center">Please enable camera permissions in your browser settings.</p>
            </div>
          )}

          {isScannerActive && hasCameraPermission && <BarcodeScanner onScan={handleScan} videoRef={videoRef} />}

          {isProcessing && (
            <div className="flex flex-col items-center gap-4 text-white">
              <Loader2 className="h-10 w-10 animate-spin"/>
              <p>Identifying product...</p>
              <p className="text-sm text-muted-foreground">{scannedCode}</p>
            </div>
          )}
        </div>
        
        {product && !isProcessing && (
          <Card className="bg-card/90 backdrop-blur-sm text-card-foreground mt-4 w-full">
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
              </div>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-3">
              <Button className="w-full" onClick={handleAddToDay} disabled={product.name === 'Unknown Product'}>Add to Day</Button>
              <Button variant="outline" className="w-full" onClick={handleScanAgain}>
                <RefreshCw className="mr-2 h-4 w-4"/>
                Scan Again
              </Button>
            </CardFooter>
          </Card>
        )}
      </main>

      {showScannerView && hasCameraPermission && (
        <footer className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-center">
          <p className="text-white text-center font-medium bg-black/50 px-4 py-2 rounded-full">Point your camera at a barcode to scan</p>
        </footer>
      )}
    </div>
  );
}

    