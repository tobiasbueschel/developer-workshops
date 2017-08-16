"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RotateCcw, Timer as TimerIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type TimerProps = {
  duration: number; // in minutes
  isActive: boolean;
  onComplete?: () => void;
  onReset?: () => void;
  className?: string;
};

export default function Timer({ duration, isActive, onComplete, onReset, className }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // Convert to seconds
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!isActive || isCompleted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsCompleted(true);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, isCompleted, onComplete]);

  // Reset timer when duration changes
  useEffect(() => {
    setTimeLeft(duration * 60);
    setIsCompleted(false);
  }, [duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleReset = () => {
    setTimeLeft(duration * 60);
    setIsCompleted(false);
    onReset?.();
  };

  const progress = duration > 0 ? (timeLeft / (duration * 60)) * 100 : 0;
  const isWarning = progress <= 20 && !isCompleted;
  const isCritical = progress <= 10 && !isCompleted;

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-md border transition-colors",
        isCompleted
          ? "bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400"
          : isCritical
            ? "bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400"
            : isWarning
              ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-600 dark:text-yellow-400"
              : "bg-muted/50 border-border/50 text-muted-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-1.5">
        <TimerIcon className={cn("h-4 w-4", isActive && !isCompleted && "animate-pulse")} />
        <span className="text-sm font-mono tabular-nums">
          {isCompleted ? "00:00" : formatTime(timeLeft)}
        </span>
      </div>
      <div className="w-12 h-1 bg-current/20 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-1000 ease-linear",
            isCompleted
              ? "bg-red-500"
              : isCritical
                ? "bg-red-500"
                : isWarning
                  ? "bg-yellow-500"
                  : "bg-current",
          )}
          style={{ width: `${Math.max(0, progress)}%` }}
        />
      </div>
      {onReset && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleReset}
              className="h-6 w-6 p-0 hover:bg-current/10"
              aria-label="Reset timer"
            >
              <RotateCcw className="h-3 w-3" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Reset timer</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
