
"use client";

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { BrowserMultiFormatReader, NotFoundException, DecodeHintType } from '@zxing/library';
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  isScanning: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, isScanning }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize the code reader once
    if (!codeReaderRef.current) {
        const hints = new Map();
        const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN_13, EAN_8, UPC_A, UPC_E, CODE_39, CODE_128, ITF, RSS_14
        hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
        codeReaderRef.current = new BrowserMultiFormatReader(hints);
    }
    
    const codeReader = codeReaderRef.current;
    
    const startScanProcess = async () => {
      if (!videoRef.current || !isScanning) return;
      
      try {
        setHasPermission(undefined);
        await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasPermission(true);

        await codeReader.decodeFromVideoDevice(undefined, videoRef.current, (result, error) => {
          if (result) {
            onScan(result.getText());
            // The isScanning prop will be set to false by the parent, which will trigger the cleanup
          } else if (error && !(error instanceof NotFoundException)) {
            console.error('Barcode scan error:', error);
            toast({
              variant: "destructive",
              title: "Scan Error",
              description: "An error occurred while scanning.",
            });
          }
        });

      } catch (err) {
        console.error("Camera access error:", err);
        setHasPermission(false);
        toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions to scan barcodes.",
        });
      }
    };

    if (isScanning) {
      startScanProcess();
    }

    return () => {
      // Cleanup function to reset the reader and stop tracks
      codeReader.reset();
    };

  }, [isScanning, onScan, toast]);

  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video 
        ref={videoRef} 
        className={cn("w-full h-full object-cover", isScanning && hasPermission ? 'block' : 'hidden')}
        playsInline 
      />
      {isScanning && (
        <>
            {hasPermission === undefined && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black/80 text-white">
                    <Loader2 className="h-8 w-8 animate-spin mb-4"/>
                    <p>Starting camera...</p>
                </div>
            )}
            
            {hasPermission === false && (
                <div className="absolute inset-0 p-4 flex items-center justify-center">
                    <Alert variant="destructive">
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>
                            Please enable camera permissions to scan barcodes.
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            
            {hasPermission === true && (
                 <p className="absolute bottom-4 text-center text-white font-medium bg-black/50 px-4 py-2 rounded-lg text-sm">
                    Point camera at a barcode to scan.
                </p>
            )}
        </>
      )}
    </div>
  );
};

export default BarcodeScanner;
