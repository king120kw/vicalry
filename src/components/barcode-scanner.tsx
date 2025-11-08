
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
  const [isReady, setIsReady] = useState(false);
  const { toast } = useToast();

  const startScan = useCallback(async () => {
    if (!videoRef.current || !isScanning) return;
    
    setHasPermission(undefined);
    setIsReady(false);
    
    if (!codeReaderRef.current) {
        const hints = new Map();
        const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN_13, EAN_8, UPC_A etc.
        hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
        codeReaderRef.current = new BrowserMultiFormatReader(hints, 500);
    }
    const codeReader = codeReaderRef.current;

    try {
      // Ensure we have camera permissions first
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
          videoRef.current.srcObject = stream;
          // Muted is necessary for autoplay in most browsers
          videoRef.current.muted = true;
          await videoRef.current.play();
          setHasPermission(true);

          // Once the video is playing, we can start decoding
          codeReader.decodeFromVideoElement(videoRef.current, (result, error) => {
            if (result) {
              onScan(result.getText());
            } else if (error && !(error instanceof NotFoundException)) {
              console.error('Barcode scan error:', error);
            }
          }).catch(err => {
              // This catch is for errors during the decoding process itself
              console.error("Decode error:", err);
          });
          setIsReady(true);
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
  }, [isScanning, onScan, toast]);

  const stopScan = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    if (isScanning) {
      startScan();
    } else {
      stopScan();
    }
    // Cleanup on component unmount
    return () => stopScan();
  }, [isScanning, startScan, stopScan]);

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
             <div className="absolute inset-0 border-8 border-white/20 rounded-2xl" />
          )}

          {hasPermission === true && !isReady && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black/50 text-white">
              <Loader2 className="h-8 w-8 animate-spin mb-4"/>
              <p>Preparing scanner...</p>
            </div>
          )}

           {hasPermission === true && isReady && (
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
