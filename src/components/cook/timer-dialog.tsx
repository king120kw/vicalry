"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface TimerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  duration: number; // in seconds
}

export default function TimerDialog({ isOpen, onClose, duration }: TimerDialogProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setTimeLeft(duration);
    setIsActive(false);
  }, [isOpen, duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      // Optional: Play a sound
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartStop = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(duration);
  };
  
  const progress = (timeLeft / duration) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">Step Timer</DialogTitle>
        </DialogHeader>
        <div className="py-8 relative flex items-center justify-center">
            <svg className="w-64 h-64 transform -rotate-90">
                <circle cx="128" cy="128" r="110" stroke="hsl(var(--secondary))" strokeWidth="20" fill="transparent" />
                <circle
                    cx="128"
                    cy="128"
                    r="110"
                    stroke="hsl(var(--primary))"
                    strokeWidth="20"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 110}
                    strokeDashoffset={(2 * Math.PI * 110) * (1 - progress / 100)}
                    className="transition-all duration-1000 ease-linear"
                />
            </svg>
            <div className="absolute text-6xl font-bold font-mono">
                {formatTime(timeLeft)}
            </div>
        </div>
        <DialogFooter className="flex-row justify-center gap-4">
          <Button onClick={handleStartStop} className="w-24">
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button variant="outline" onClick={handleReset} className="w-24">
            Reset
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
