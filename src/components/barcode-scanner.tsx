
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

  const startScan = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices) {
        toast({ variant: "destructive", title: "Camera not supported." });
        setHasPermission(false);
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        streamRef.current = stream;
        
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            // The oncanplay event will trigger playing the video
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


  const onVideoCanPlay = () => {
    if (videoRef.current && isScanning) {
        videoRef.current.play().catch(e => console.error("Video play interrupted:", e));
        
        if (!codeReaderRef.current) {
            const hints = new Map();
            const formats = [10, 11, 1, 2, 4, 7, 8, 9]; // EAN13, EAN8, UPC_A, UPC_E, Code39, Code128, ITF, RSS14
            hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
            codeReaderRef.current = new BrowserMultiFormatReader(hints);
        }

        if (codeReaderRef.current && videoRef.current) {
             codeReaderRef.current.decodeFromVideoElement(videoRef.current, (result, err) => {
                if (result) {
                    const scannedText = result.getText();
                    // Debounce to prevent multiple scans of the same code
                    if (scannedText !== lastScannedRef.current) {
                        lastScannedRef.current = scannedText;
                        onScan(scannedText);

                        if (scanTimeoutRef.current) clearTimeout(scanTimeoutRef.current);
                        scanTimeoutRef.current = setTimeout(() => {
                            lastScannedRef.current = null;
                        }, 3000);
                    }
                }
                if (err && !(err instanceof NotFoundException)) {
                    console.error('Barcode scan error:', err);
                }
            });
        }
    }
  };


  useEffect(() => {
    if (isScanning) {
        startScan();
    }
    
    // Cleanup function
    return () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
        if (codeReaderRef.current) {
            codeReaderRef.current.reset();
        }
        if (scanTimeoutRef.current) {
            clearTimeout(scanTimeoutRef.current);
        }
    };
  }, [isScanning, startScan]);

  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video 
        ref={videoRef} 
        className={cn("w-full h-full object-cover", isScanning && hasPermission ? 'block' : 'hidden')}
        muted 
        playsInline 
        onCanPlay={onVideoCanPlay}
      />
      {isScanning && (
        <>
            <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
                <div className="w-full max-w-sm aspect-[4/2] border-4 border-white/50 rounded-lg shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-500/80 animate-pulse" 
                        style={{ animation: 'scan 1.5s infinite linear' }}
                    />
                </div>
            </div>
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
                            Please enable camera permissions in your browser settings to scan barcodes.
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            <p className="absolute bottom-4 text-center text-white font-medium bg-black/50 px-4 py-2 rounded-lg text-sm">
                Align any product barcode within the frame to scan.
            </p>
        </>
      )}
    </div>
  );
};

export default BarcodeScanner;
