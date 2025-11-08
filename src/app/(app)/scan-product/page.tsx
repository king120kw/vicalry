"use client";

import { useState, useTransition, useCallback } from "react";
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
import { recommendHealthierAlternatives } from "@/ai/flows/recommend-healthier-alternatives";
import { ArrowLeft, RefreshCw, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import BarcodeScanner from "@/components/barcode-scanner";
import Image from "next/image";

// Mock product data - in a real app this would come from the backend
const MOCK_PRODUCT_DATA: { [key: string]: any } = {
  "8901058843224": {
    name: "Sugary Cereal",
    brand: "BrandName",
    calories: 400,
    imageUrl: "https://picsum.photos/seed/cereal/400",
    imageHint: "cereal box",
    nutrition: "High in sugar, low in fiber.",
  },
  "default": {
    name: "Unknown Product",
    brand: "Unknown",
    calories: 0,
    imageUrl: "https://picsum.photos/seed/unknown/400",
    imageHint: "product package",
    nutrition: "Could not retrieve nutritional information.",
  }
};

type Product = {
  name: string;
  brand: string;
  calories: number;
  imageUrl: string;
  imageHint: string;
  nutrition: string;
};

export default function ScanProductPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isScanning, setIsScanning] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  const handleScan = useCallback((barcode: string) => {
    if (!barcode) return;
    setIsScanning(false); // Stop scanning once a barcode is found
    toast({ title: "Barcode Detected!", description: barcode });
    
    startTransition(async () => {
      try {
        // --- Backend API Call Would Happen Here ---
        // const response = await fetch('/api/scan-barcode', {
        //   method: 'POST',
        //   body: JSON.stringify({ barcode, userId: '...' })
        // });
        // const data = await response.json();
        // setProduct(data.product);

        // For now, using mock data
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        const fetchedProduct = MOCK_PRODUCT_DATA[barcode] || MOCK_PRODUCT_DATA.default;
        setProduct(fetchedProduct);
        
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Product Lookup Failed",
          description: "Could not fetch product details. Please try again.",
        });
        setIsScanning(true); // Allow scanning again on failure
      }
    });
  }, [toast]);

  const handleScanAgain = () => {
    setProduct(null);
    setIsScanning(true);
  };

  const handleAddToDay = () => {
    if (!product) return;
    toast({
        title: "Product Added!",
        description: `${product.name} has been added to your daily log.`
    });
    // Here you would typically save to a database
    router.push('/dashboard');
  }

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <header className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-center">
        <Button variant="ghost" size="icon" className="bg-black/50 rounded-full hover:bg-black/70" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold">Scan Product</h1>
        <div className="w-10" />
      </header>
      
      <main className="w-full max-w-lg mx-auto flex-1 flex flex-col justify-center">
        {isScanning ? (
            <BarcodeScanner onScan={handleScan} />
        ) : (
             <Card className="bg-card/90 backdrop-blur-sm text-card-foreground">
                <CardHeader>
                    <CardTitle>{isPending ? "Fetching Product Details..." : "Product Found!"}</CardTitle>
                </CardHeader>
                <CardContent>
                {isPending ? (
                    <div className="space-y-4 flex flex-col items-center justify-center min-h-[250px]">
                        <Loader2 className="h-10 w-10 animate-spin text-primary"/>
                        <p className="text-muted-foreground">Looking up barcode...</p>
                    </div>
                    ) : product ? (
                    <div className="space-y-4">
                       <div className="flex items-center gap-4">
                           <Image 
                                src={product.imageUrl} 
                                alt={product.name} 
                                width={100} 
                                height={100} 
                                className="rounded-lg object-cover"
                                data-ai-hint={product.imageHint}
                           />
                           <div className="flex-1">
                                <p className="text-xl font-bold">{product.name}</p>
                                <p className="text-muted-foreground">{product.brand}</p>
                                <p className="text-primary font-bold text-lg">{product.calories} kcal</p>
                           </div>
                       </div>
                       <CardDescription>{product.nutrition}</CardDescription>
                       <p className="text-xs text-center text-muted-foreground pt-2">AI-generated summary: This product appears to be suitable for your daily target.</p>
                    </div>
                ) : null}
                </CardContent>
                {product && !isPending && (
                    <CardFooter className="grid grid-cols-2 gap-3">
                        <Button className="w-full" onClick={handleAddToDay}>Add to Day</Button>
                        <Button variant="outline" className="w-full" onClick={handleScanAgain}>
                            <RefreshCw className="mr-2 h-4 w-4"/>
                            Scan Again
                        </Button>
                    </CardFooter>
                )}
            </Card>
        )}
      </main>
    </div>
  );
}
