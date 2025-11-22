'use client';

import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TimerWidgetProps {
  durationInMinutes: number;
}

export function TimerWidget({ durationInMinutes }: TimerWidgetProps) {
  const initialTime = durationInMinutes * 60;
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = useCallback(() => {
    setIsActive(false);
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (!isActive && timeLeft !== 0) {
      if (interval) clearInterval(interval);
    } else if (timeLeft === 0) {
      setIsActive(false);
       if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);
  
  useEffect(() => {
    reset();
  }, [durationInMinutes, reset]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-6 bg-secondary rounded-lg">
      <div className="text-6xl font-mono font-bold text-foreground">
        <span>{String(minutes).padStart(2, '0')}</span>:
        <span>{String(seconds).padStart(2, '0')}</span>
      </div>
      <div className="flex space-x-4">
        <Button onClick={toggle} size="icon" className="w-16 h-16 rounded-full">
          {isActive ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
        </Button>
        <Button onClick={reset} variant="outline" size="icon" className="w-16 h-16 rounded-full">
          <RotateCcw className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
}
