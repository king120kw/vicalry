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
  const [hasPermission, setHasPermission] = useState<boolean | undefined>(undefined);
  const { toast } = useToast();
  const [isVideoReady, setIsVideoReady] = useState(false);
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const streamRef = useRef<MediaStream | null>(null);

  const cleanupStream = useCallback(() => {
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    codeReaderRef.current.reset();
  }, []);


  const startScan = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices) {
        toast({ variant: "destructive", title: "Camera not supported." });
        setHasPermission(false);
        return;
    }
    
    setHasPermission(undefined);
    setIsVideoReady(false);
    
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        streamRef.current = stream;
        
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            // The onLoadedMetadata event will set isVideoReady to true
        }
        setHasPermission(true);
    } catch (err) {
        console.error("Camera permission error:", err);
        setHasPermission(false);
        toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions in your browser settings.",
        });
    }
  }, [toast]);
  
  useEffect(() => {
    if (isScanning) {
        startScan();
    } else {
        cleanupStream();
    }
    
    return () => {
        cleanupStream();
    };
  }, [isScanning, startScan, cleanupStream]);

  useEffect(() => {
    if (isScanning && isVideoReady && videoRef.current) {
      const videoElement = videoRef.current;
      let lastScanned: string | null = null;
      let scanTimeout: NodeJS.Timeout | null = null;
      
      const hints = new Map();
      const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN13, EAN8, UPC_A, UPC_E, Code39, Code128, ITF, RSS14
      hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
      codeReaderRef.current.hints = hints;

      try {
        codeReaderRef.current.decodeFromVideoElement(videoElement, (result, err) => {
          if (result) {
            const scannedText = result.getText();
            if (scannedText !== lastScanned) {
              lastScanned = scannedText;
              onScan(scannedText);

              if (scanTimeout) clearTimeout(scanTimeout);
              scanTimeout = setTimeout(() => {
                lastScanned = null;
              }, 3000);
            }
          }
          if (err && !(err instanceof NotFoundException)) {
            console.error('Barcode scan error:', err);
          }
        });
      } catch (err) {
        console.error("Error starting barcode decoder:", err);
      }
    }
  }, [isScanning, isVideoReady, onScan]);


  const handleVideoReady = async () => {
    if(videoRef.current) {
        try {
            await videoRef.current.play();
            setIsVideoReady(true);
        } catch(e) {
            console.error("Video play error:", e);
        }
    }
  }


  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video 
        ref={videoRef} 
        className={cn("w-full h-full object-cover", isScanning && hasPermission ? 'block' : 'hidden')}
        muted 
        playsInline 
        onLoadedMetadata={handleVideoReady}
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
            
            {hasPermission === true && !isVideoReady && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black/80 text-white">
                    <Loader2 className="h-8 w-8 animate-spin mb-4"/>
                    <p>Preparing video feed...</p>
                </div>
            )}

            <p className="absolute bottom-4 text-center text-white font-medium bg-black/50 px-4 py-2 rounded-lg text-sm">
                Point camera at a barcode to scan.
            </p>
        </>
      )}
    </div>
  );
};

export default BarcodeScanner;
