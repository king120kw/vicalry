
"use client";

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';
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
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const { toast } = useToast();
  const lastScannedRef = useRef<string | null>(null);
  const scanTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  const cleanup = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
  }, []);

  const startScanning = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices || !videoRef.current || !isScanning) {
        if (!isScanning) cleanup();
        return;
    }

    if (!codeReaderRef.current) {
      codeReaderRef.current = new BrowserMultiFormatReader();
    }
    
    try {
        const videoInputDevices = await codeReaderRef.current.listVideoInputDevices();
        if (videoInputDevices.length === 0) {
            throw new Error("No video input devices found.");
        }
        const selectedDeviceId = videoInputDevices[0].deviceId;
        
        setHasCameraPermission(true);

        if (videoRef.current && isVideoReady) {
             codeReaderRef.current.decodeFromVideoDevice(selectedDeviceId, videoRef.current, (result, err) => {
                if (result) {
                    const scannedText = result.getText();
                    if (scannedText !== lastScannedRef.current) {
                      lastScannedRef.current = scannedText;
                      onScan(scannedText);

                      // Prevent re-scanning the same code for a few seconds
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

    } catch (err) {
        console.error('Camera permission or scanning error:', err);
        setHasCameraPermission(false);
        toast({
            variant: "destructive",
            title: "Camera Error",
            description: "Could not start camera. Please check permissions.",
        });
    }
  }, [onScan, toast, isVideoReady, isScanning, cleanup]);

  useEffect(() => {
    if (isScanning && isVideoReady) {
        startScanning();
    } else {
        cleanup();
    }
    
    return () => {
      cleanup();
       if (scanTimeoutRef.current) {
        clearTimeout(scanTimeoutRef.current);
      }
    };
  }, [startScanning, cleanup, isVideoReady, isScanning]);

  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video 
        ref={videoRef} 
        className={cn("w-full h-full object-cover", isVideoReady && isScanning ? 'block' : 'hidden')}
        muted 
        playsInline 
        autoPlay
        onLoadedMetadata={() => setIsVideoReady(true)} 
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
            {hasCameraPermission === undefined && !isVideoReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black/80">
                    <Loader2 className="h-8 w-8 animate-spin mb-4"/>
                    <p>Starting camera...</p>
                </div>
            )}
            {hasCameraPermission === false && (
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
