"use client";

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const { toast } = useToast();

  const cleanup = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
  }, []);

  const startScanning = useCallback(async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices) {
        setHasCameraPermission(false);
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.setAttribute("playsinline", "true");
            videoRef.current.play().catch(console.error);

            codeReaderRef.current = new BrowserMultiFormatReader();
            setHasCameraPermission(true);

            codeReaderRef.current.decodeFromVideoDevice(undefined, videoRef.current, (result, err) => {
                if (result) {
                    onScan(result.getText());
                }
                if (err && !(err instanceof NotFoundException)) {
                    console.error('Barcode scan error:', err);
                }
            });
        }
    } catch (err) {
        console.error('Camera permission error:', err);
        setHasCameraPermission(false);
        toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Camera access is required to scan barcodes.",
        });
    }
  }, [onScan, toast]);

  useEffect(() => {
    startScanning();
    return () => {
      cleanup();
    };
  }, [startScanning, cleanup]);

  return (
    <div className="w-full aspect-video relative rounded-lg overflow-hidden bg-black flex items-center justify-center">
      <video ref={videoRef} className="w-full h-full object-cover" />
      <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
          <div className="w-full max-w-sm aspect-[4/2] border-4 border-white/50 rounded-lg shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]">
             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-500 animate-pulse" />
          </div>
      </div>
      {hasCameraPermission === false && (
          <div className="absolute inset-0 p-4">
              <Alert variant="destructive">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                      Please enable camera permissions in your browser settings to scan barcodes.
                  </AlertDescription>
              </Alert>
          </div>
      )}
      <p className="absolute bottom-4 text-center text-white font-medium bg-black/50 px-4 py-2 rounded-lg">
          Align the barcode within the frame to scan
      </p>
    </div>
  );
};

export default BarcodeScanner;
