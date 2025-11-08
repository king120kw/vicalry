
"use client";

import React, { useRef, useEffect, useCallback } from 'react';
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
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const { toast } = useToast();

  const startScan = useCallback(async () => {
    if (!videoRef.current) return;
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      codeReaderRef.current.decodeFromVideoElement(videoRef.current, (result, error) => {
        if (result) {
          onScan(result.getText());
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
      toast({
        variant: "destructive",
        title: "Camera Access Denied",
        description: "Please enable camera permissions to scan barcodes.",
      });
    }
  }, [onScan, toast]);

  const stopScan = useCallback(() => {
    codeReaderRef.current.reset();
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
    return () => stopScan();
  }, [isScanning, startScan, stopScan]);

  return (
    <div className="w-full aspect-video relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
      <video
        ref={videoRef}
        id="barcode-preview"
        className={cn("w-full h-full object-cover", isScanning ? 'block' : 'hidden')}
        autoPlay
        playsInline
        muted
      />
       {isScanning && (
          <p className="absolute bottom-4 text-center text-white font-medium bg-black/50 px-4 py-2 rounded-lg text-sm">
             Point camera at a barcode to scan.
          </p>
       )}
    </div>
  );
};

export default BarcodeScanner;
