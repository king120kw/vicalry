
"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Loader2, VideoOff } from 'lucide-react';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';

interface BarcodeScannerProps {
  onScan: (result: string) => void;
  active: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, active }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"idle" | "starting" | "ready" | "error">("idle");
  const { toast } = useToast();
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const [lastScanned, setLastScanned] = useState<string | null>(null);

  const startScan = useCallback(async () => {
    if (!videoRef.current || !active) {
      return;
    }
    
    setStatus("starting");
    setLastScanned(null);
    const codeReader = codeReaderRef.current;

    try {
      const videoInputDevices = await codeReader.listVideoInputDevices();
      const selectedDeviceId = videoInputDevices.length > 0 ? videoInputDevices[0].deviceId : undefined;
      
      if (!selectedDeviceId) {
          throw new Error("No camera devices found.");
      }

      const controls = await codeReader.decodeFromVideoDevice(selectedDeviceId, videoRef.current, (result, error) => {
        if (result) {
          const scannedText = result.getText();
          // Debounce to prevent multiple scans of the same code
          if (scannedText !== lastScanned) {
            setLastScanned(scannedText);
            onScan(scannedText);
            // Add a small delay before allowing another scan
            setTimeout(() => setLastScanned(null), 2000);
          }
        } else if (error && !(error instanceof NotFoundException)) {
          console.error("Barcode decoding error:", error);
        }
      });
      
      setStatus("ready");

      // Stop function to be called on cleanup
      return () => {
        controls.stop();
        codeReader.reset();
      };

    } catch (err: any) {
      console.error("Camera access error:", err);
      setStatus("error");
      toast({
        variant: "destructive",
        title: "Camera Access Denied",
        description: err.message || "Please enable camera permissions to scan barcodes.",
      });
      return () => codeReader.reset();
    }
  }, [active, onScan, toast, lastScanned]);

  useEffect(() => {
    let stopFunction: (() => void) | undefined;
    
    if (active) {
      const start = async () => {
        stopFunction = await startScan();
      };
      start();
    }

    return () => {
      if (stopFunction) {
        stopFunction();
      } else {
        codeReaderRef.current.reset();
      }
    };
  }, [active, startScan]);


  return (
    <>
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        style={{ transform: 'scaleX(-1)' }} // Mirror the video feed
      />
       {status === "starting" && (
         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
            <Loader2 className="h-10 w-10 animate-spin mb-4 text-white"/>
            <p className="text-white">Starting camera...</p>
        </div>
       )}
       {status === "error" && (
           <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4">
               <VideoOff className="h-10 w-10 text-destructive mb-4" />
               <p className="text-destructive text-center font-semibold">Could not access camera.</p>
               <p className="text-muted-foreground text-xs text-center">Please check permissions and refresh.</p>
            </div>
       )}
    </>
  );
};

export default BarcodeScanner;
