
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
  const streamRef = useRef<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | undefined>(undefined);
  const { toast } = useToast();
  const lastScannedRef = useRef<string | null>(null);
  const scanTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const cleanupStream = useCallback(() => {
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    if (codeReaderRef.current) {
        codeReaderRef.current.reset();
    }
  }, []);

  const startScan = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices) {
        toast({ variant: "destructive", title: "Camera not supported." });
        setHasPermission(false);
        return;
    }
    
    cleanupStream();
    setHasPermission(undefined);

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        streamRef.current = stream;
        
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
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
  }, [toast, cleanupStream]);

  const onVideoCanPlay = useCallback(() => {
    if (videoRef.current) {
        setIsVideoReady(true);
        videoRef.current.play().catch(e => console.error("Video play error:", e));

        if (!codeReaderRef.current) {
            const hints = new Map();
            const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN13, EAN8, UPC_A, UPC_E, Code39, Code128, ITF, RSS14
            hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
            codeReaderRef.current = new BrowserMultiFormatReader(hints);
        }

        if (codeReaderRef.current) {
             codeReaderRef.current.decodeFromVideoElement(videoRef.current, (result, err) => {
                if (result) {
                    const scannedText = result.getText();
                    if (scannedText !== lastScannedRef.current) {
                        lastScannedRef.current = scannedText;
                        onScan(scannedText);
                        if (scanTimeoutRef.current) clearTimeout(scanTimeoutRef.current);
                        scanTimeoutRef.current = setTimeout(() => {
                            lastScannedRef.current = null;
                        }, 3000); // 3-second debounce
                    }
                }
                if (err && !(err instanceof NotFoundException)) {
                    console.error('Barcode scan error:', err);
                }
            });
        }
    }
  }, [onScan]);

  useEffect(() => {
    if (isScanning) {
        startScan();
    } else {
        cleanupStream();
    }
    
    return () => {
        cleanupStream();
        if (scanTimeoutRef.current) {
            clearTimeout(scanTimeoutRef.current);
        }
    };
  }, [isScanning, startScan, cleanupStream]);

  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video 
        ref={videoRef} 
        className={cn("w-full h-full object-cover", isScanning && hasPermission ? 'block' : 'hidden')}
        muted 
        playsInline 
        onCanPlay={onVideoCanPlay}
        onLoadedMetadata={() => setIsVideoReady(true)}
      />
      {isScanning && (
        <>
            {!isVideoReady && (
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
                            Please enable camera permissions in your browser settings to scan barcodes.
                        </AlertDescription>
                    </Alert>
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
