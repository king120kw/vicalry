
"use client";

import React, { useEffect, useRef, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast";
import { BrowserMultiFormatReader, IScannerControls, NotFoundException } from '@zxing/library';

interface BarcodeScannerProps {
  onScan: (result: string) => void;
  videoRef: React.RefObject<HTMLVideoElement>;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, videoRef }) => {
  const codeReaderRef = useRef(new BrowserMultiFormatReader());
  const controlsRef = useRef<IScannerControls | null>(null);

  const startScan = useCallback(async () => {
    if (!videoRef.current) {
        console.error("Video element not available for scanning.");
        return;
    }

    const codeReader = codeReaderRef.current;
    try {
      // Use decodeFromVideoElement which returns controls
      controlsRef.current = await codeReader.decodeFromVideoElement(videoRef.current, (result, error) => {
        if (result) {
            onScan(result.getText());
            if (controlsRef.current) {
                controlsRef.current.stop();
                controlsRef.current = null; // Prevent re-use
            }
        } else if (error && !(error instanceof NotFoundException)) {
            // We can ignore NotFoundException as it's part of the normal scanning process
            console.error("Barcode decoding error:", error);
        }
      });
    } catch (err: any) {
      console.error("Error starting scanner:", err);
    }
  }, [videoRef, onScan]);

  useEffect(() => {
    // Only start scanning if the video element is ready and has a stream
    if (videoRef.current && videoRef.current.srcObject) {
       startScan();
    }

    // Cleanup function to stop scanning
    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
        controls.current = null;
      }
      codeReaderRef.current.reset();
    };
  }, [videoRef, startScan]);


  return null; // This component does not render anything itself
};

export default BarcodeScanner;
