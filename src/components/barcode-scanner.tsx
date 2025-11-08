"use client";

import React, { useEffect, useCallback, useRef, useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from 'lucide-react';

interface BarcodeScannerProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  onReady: () => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ videoRef, onReady }) => {
  const { toast } = useToast();
  const [status, setStatus] = useState<"idle" | "starting" | "ready" | "error">("idle");
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (!videoRef.current) return;
    setStatus("starting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      
      videoRef.current.onloadedmetadata = () => {
        videoRef.current?.play().catch(e => console.error("Video play failed:", e));
        setStatus("ready");
        onReady();
      };
      videoRef.current.onplay = () => {
        setStatus("ready");
        onReady();
      };

    } catch (err) {
      console.error("Camera access error:", err);
      setStatus("error");
      toast({
        variant: "destructive",
        title: "Camera Access Denied",
        description: "Please enable camera permissions to scan barcodes.",
      });
    }
  }, [videoRef, onReady, toast]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  return (
    <>
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        playsInline
        muted
      />
       {status === "starting" && (
         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
            <Loader2 className="h-10 w-10 animate-spin mb-4 text-white"/>
            <p className="text-white">Starting camera...</p>
        </div>
       )}
       {status === "error" && (
           <div className="absolute inset-0 flex items-center justify-center bg-black/50 p-4">
               <p className="text-destructive text-center">Could not access camera. Please check permissions.</p>
            </div>
       )}
    </>
  );
};

export default BarcodeScanner;
