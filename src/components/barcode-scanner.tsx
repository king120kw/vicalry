
"use client";

import React, { useEffect, useRef, useCallback, useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Loader2, VideoOff } from 'lucide-react';
import { BrowserMultiFormatReader, NotFoundException, IScannerControls } from '@zxing/library';

interface BarcodeScannerProps {
  onScan: (result: string) => void;
  active: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, active }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"idle" | "starting" | "ready" | "error">("idle");
  const { toast } = useToast();
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const controlsRef = useRef<IScannerControls | null>(null);
  const [lastScanned, setLastScanned] = useState<string | null>(null);

  const startScan = useCallback(async () => {
    if (!videoRef.current || !active) {
      return;
    }
    
    setStatus("starting");
    const codeReader = codeReaderRef.current;

    try {
      const videoInputDevices = await codeReader.listVideoInputDevices();
      if (videoInputDevices.length === 0) {
          throw new Error("No camera devices found.");
      }
      const firstDeviceId = videoInputDevices[0].deviceId;

      controlsRef.current = await codeReader.decodeFromVideoDevice(firstDeviceId, videoRef.current, (result, error) => {
        if (result) {
          const scannedText = result.getText();
          if (scannedText !== lastScanned) {
            setLastScanned(scannedText);
            onScan(scannedText);
            setTimeout(() => setLastScanned(null), 2000); 
          }
        } else if (error && !(error instanceof NotFoundException)) {
          console.error("Barcode decoding error:", error);
        }
      });
      
      setStatus("ready");

    } catch (err: any) {
      console.error("Camera access error:", err);
      setStatus("error");
      toast({
        variant: "destructive",
        title: "Camera Access Denied",
        description: err.message || "Please enable camera permissions to scan barcodes.",
      });
    }
  }, [active, onScan, toast, lastScanned]);

  useEffect(() => {
    if (active) {
      startScan();
    }

    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
        controlsRef.current = null;
      }
      codeReaderRef.current.reset();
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
