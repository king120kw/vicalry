
"use client";

import React, { useRef, useEffect, useCallback } from 'react';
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
  const streamRef = useRef<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = React.useState<boolean | undefined>(undefined);
  const { toast } = useToast();

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!codeReaderRef.current) {
      const hints = new Map();
      const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN_13, EAN_8, UPC_A, UPC_E, CODE_39, CODE_128, ITF, etc.
      hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
      codeReaderRef.current = new BrowserMultiFormatReader(hints, 500); // 500ms between scans
    }
    const codeReader = codeReaderRef.current;

    const startScan = async () => {
      if (!isScanning || !videoRef.current) {
        stopStream();
        codeReader.reset();
        return;
      }
      
      setHasPermission(undefined);

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        streamRef.current = stream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          // Muted is necessary for autoplay in most browsers
          videoRef.current.muted = true; 
          await videoRef.current.play();
          setHasPermission(true);

          await codeReader.decodeFromVideoElement(videoRef.current, (result, error) => {
            if (result) {
              // A barcode was successfully detected
              onScan(result.getText());
              // Parent component will set isScanning to false, which will trigger cleanup.
            } else if (error && !(error instanceof NotFoundException)) {
              // An error other than "barcode not found" occurred.
              console.error('Barcode scan error:', error);
            }
            // If it's a NotFoundException, we do nothing and let it keep scanning.
          });
        }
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
    
    startScan();

    // Cleanup function
    return () => {
      stopStream();
      codeReader.reset();
    };
  }, [isScanning, onScan, toast, stopStream]);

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
