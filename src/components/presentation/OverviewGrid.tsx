"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Streamdown } from "streamdown";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  slides: string[];
  currentIndex: number;
  onSlideSelect: (index: number) => void;
  onClose: () => void;
  className?: string;
};

export default function OverviewGrid({
  slides,
  currentIndex,
  onSlideSelect,
  onClose,
  className,
}: Props) {
  const [focusedIndex, setFocusedIndex] = useState(currentIndex);
  const gridRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleSlideClick = useCallback(
    (index: number) => {
      onSlideSelect(index);
      onClose();
    },
    [onSlideSelect, onClose],
  );

  // Calculate grid dimensions for navigation
  const getGridDimensions = useCallback(() => {
    if (!gridRef.current) return { cols: 4, rows: 0 };

    // Get the actual computed grid columns
    const computedStyle = getComputedStyle(gridRef.current);
    const gridTemplateColumns = computedStyle.gridTemplateColumns;

    // Count the number of columns by counting the non-empty parts
    const cols = gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length;

    // Fallback to responsive breakpoints if calculation fails
    const fallbackCols = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 3 : 2;
    const actualCols = cols > 0 ? cols : fallbackCols;
    const rows = Math.ceil(slides.length / actualCols);

    return { cols: actualCols, rows };
  }, [slides.length]);

  // Navigate with arrow keys
  const navigateToSlide = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      const { cols } = getGridDimensions();
      let newIndex = focusedIndex;

      switch (direction) {
        case "up":
          // Move up by one row (subtract columns)
          newIndex = Math.max(0, focusedIndex - cols);
          break;
        case "down":
          // Move down by one row (add columns)
          newIndex = Math.min(slides.length - 1, focusedIndex + cols);
          break;
        case "left":
          // Move left by one column
          newIndex = Math.max(0, focusedIndex - 1);
          break;
        case "right":
          // Move right by one column
          newIndex = Math.min(slides.length - 1, focusedIndex + 1);
          break;
      }

      // Only update if we actually moved
      if (newIndex !== focusedIndex && newIndex >= 0 && newIndex < slides.length) {
        setFocusedIndex(newIndex);

        // Scroll the focused slide into view after a brief delay
        setTimeout(() => {
          const slideElement = slideRefs.current[newIndex];
          if (slideElement) {
            slideElement.scrollIntoView({
              behavior: "smooth",
              block: "center",
              inline: "center",
            });
          }
        }, 50);
      }
    },
    [focusedIndex, slides.length, getGridDimensions],
  );

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle navigation keys when overview is open
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Home",
          "End",
          "Enter",
          " ",
          "Escape",
        ].includes(e.key)
      ) {
        e.preventDefault();
        e.stopPropagation();

        switch (e.key) {
          case "ArrowUp":
            navigateToSlide("up");
            break;
          case "ArrowDown":
            navigateToSlide("down");
            break;
          case "ArrowLeft":
            navigateToSlide("left");
            break;
          case "ArrowRight":
            navigateToSlide("right");
            break;
          case "Home":
            setFocusedIndex(0);
            break;
          case "End":
            setFocusedIndex(slides.length - 1);
            break;
          case "Enter":
          case " ":
            handleSlideClick(focusedIndex);
            break;
          case "Escape":
            onClose();
            break;
        }
      }
    };

    // Use capture phase to intercept before main presentation
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [navigateToSlide, handleSlideClick, focusedIndex, onClose]);

  // Update focused index when currentIndex changes
  useEffect(() => {
    setFocusedIndex(currentIndex);
  }, [currentIndex, slides.length]);

  // Auto focus the grid for keyboard users when opened
  useEffect(() => {
    const grid = gridRef.current;
    if (grid) {
      grid.focus({ preventScroll: true });
    }
  }, []);

  // Move DOM focus to the focused slide so screen readers and focus ring follow
  useEffect(() => {
    const el = slideRefs.current[focusedIndex];
    if (el) {
      el.focus({ preventScroll: true });
    }
  }, [focusedIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 z-50 bg-background/95 backdrop-blur-md",
        "flex flex-col items-center justify-center p-8",
        className,
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-title"
      onClick={onClose}
    >
      <div className="w-full max-w-6xl">
        <div className="mb-8 text-center">
          <h2 id="overview-title" className="text-3xl font-bold text-foreground mb-2">
            Quick Overview
          </h2>
          <p className="text-muted-foreground">
            Press <kbd className="px-2 py-1 bg-muted rounded text-sm">o</kbd> or click the grid
            button to toggle this view
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent"
          role="grid"
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              ref={(el: HTMLDivElement | null) => {
                slideRefs.current[index] = el;
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "relative group cursor-pointer rounded-lg overflow-hidden",
                "border-2 transition-all duration-200",
                "hover:scale-105 hover:shadow-lg",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                index === currentIndex
                  ? "border-primary shadow-lg shadow-primary/20"
                  : index === focusedIndex
                    ? "border-primary/70 shadow-md shadow-primary/10"
                    : "border-border hover:border-primary/50",
              )}
              onClick={() => handleSlideClick(index)}
              onMouseEnter={() => setFocusedIndex(index)}
              tabIndex={0}
              role="gridcell"
              aria-selected={index === focusedIndex}
              aria-label={`Slide ${index + 1}`}
            >
              {/* Slide number badge */}
              <div className="absolute top-2 right-2 z-10">
                <div
                  className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    index === currentIndex
                      ? "bg-primary text-primary-foreground"
                      : "bg-background/80 text-foreground",
                  )}
                >
                  {index + 1}
                </div>
              </div>

              {/* Slide content preview */}
              <div className="aspect-video bg-card p-4 overflow-hidden">
                <div className="h-full w-full text-xs prose prose-neutral dark:prose-invert max-w-none">
                  <Streamdown
                    className="prose-sm"
                    components={{
                      // Simplified components for preview
                      img: () => null, // Hide images in preview
                      pre: () => null, // Hide code blocks in preview
                      code: ({ children }: { children: React.ReactNode }) => (
                        <span className="bg-muted px-1 rounded text-xs">{children}</span>
                      ),
                      h1: ({ children }: { children: React.ReactNode }) => (
                        <h1 className="text-sm font-bold mb-1">{children}</h1>
                      ),
                      h2: ({ children }: { children: React.ReactNode }) => (
                        <h2 className="text-xs font-semibold mb-1">{children}</h2>
                      ),
                      h3: ({ children }: { children: React.ReactNode }) => (
                        <h3 className="text-xs font-medium mb-1">{children}</h3>
                      ),
                      p: ({ children }: { children: React.ReactNode }) => (
                        <p className="text-xs leading-tight mb-1">{children}</p>
                      ),
                      ul: ({ children }: { children: React.ReactNode }) => (
                        <ul className="text-xs space-y-0.5">{children}</ul>
                      ),
                      li: ({ children }: { children: React.ReactNode }) => <li className="text-xs">{children}</li>,
                    }}
                  >
                    {slide}
                  </Streamdown>
                </div>
              </div>

              {/* Current slide indicator */}
              {index === currentIndex && (
                <div className="absolute inset-0 border-2 border-primary rounded-lg pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Use <kbd className="px-2 py-1 bg-muted rounded text-sm">↑↓←→</kbd> to navigate,{" "}
            <kbd className="px-2 py-1 bg-muted rounded text-sm">Enter</kbd> to select, or{" "}
            <kbd className="px-2 py-1 bg-muted rounded text-sm">Esc</kbd> to close
          </p>
        </div>
      </div>
    </motion.div>
  );
}
