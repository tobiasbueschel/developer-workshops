"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const Tldraw = dynamic(() => import("tldraw").then((m) => m.Tldraw), {
  ssr: false,
});

type Props = {
  onClose: () => void;
  className?: string;
};

export default function WhiteboardOverlay({ onClose, className }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div className={cn("absolute inset-0 z-20 bg-background/95 backdrop-blur-md", className)}>
      <div className="absolute inset-0 z-10">
        {/*
          Tldraw takes the full container. The CSS for tldraw is imported globally in app/layout.tsx.
        */}
        <Tldraw persistenceKey="workshop-whiteboard" inferDarkMode />
      </div>
    </div>
  );
}
