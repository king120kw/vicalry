
"use client";

import React, { useEffect, useRef, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast";
import { BrowserMultiFormatReader, IScannerControls, NotFoundException } from '@zxing/library';

interface BarcodeScannerProps {
  onScan: (result: string) => void;
  videoRef: React.RefObject<HTMLVideoElement>;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, videoRef }) => {
  const { toast } = useToast();
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const controlsRef = useRef<IScannerControls | null>(null);

  const startScan = useCallback(async () => {
    if (!videoRef.current) {
        console.error("Video element not available.");
        return;
    }

    const codeReader = codeReaderRef.current;
    try {
      controlsRef.current = await codeReader.decodeFromVideoElement(videoRef.current, (result, error) => {
        if (result) {
            onScan(result.getText());
             if (controlsRef.current) {
                controlsRef.current.stop();
                controlsRef.current = null;
            }
        } else if (error && !(error instanceof NotFoundException)) {
            console.error("Barcode decoding error:", error);
        }
      });
    } catch (err: any) {
      console.error("Error starting scanner:", err);
      toast({
        variant: "destructive",
        title: "Scanner Error",
        description: err.message || "Could not start the barcode scanner.",
      });
    }
  }, [videoRef, onScan, toast]);

  useEffect(() => {
    startScan();

    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
        controlsRef.current = null;
      }
      codeReaderRef.current.reset();
    };
  }, [startScan]);

  return null; // This component does not render anything itself
};

export default BarcodeScanner;
