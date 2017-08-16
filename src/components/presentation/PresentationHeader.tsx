"use client";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme/ThemeToggle";
import Timer from "@/components/presentation/Timer";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Settings,
  Play,
  Pause,
  Grid3X3,
  Pencil,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "../ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type Props = {
  title: string;
  currentIndex: number;
  totalSlides: number;
  duration: number;
  isTimerActive: boolean;
  isFullscreen: boolean;
  isOverviewMode: boolean;
  isWhiteboardOpen: boolean;
  isAgendaVisible: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToggleFullscreen: () => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onTimerComplete: () => void;
  onToggleOverview: () => void;
  onToggleWhiteboard: () => void;
  onToggleAgenda: () => void;
  className?: string;
};

export default function PresentationHeader({
  title,
  currentIndex,
  totalSlides,
  duration,
  isTimerActive,
  isFullscreen,
  isOverviewMode,
  isWhiteboardOpen,
  onPrevious,
  onNext,
  onToggleFullscreen,
  onToggleTimer,
  onResetTimer,
  onTimerComplete,
  onToggleOverview,
  onToggleWhiteboard,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-6 py-3 border-b border-border/50 bg-background/95 backdrop-blur-md sticky top-0 z-10 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarTrigger />
          </TooltipTrigger>
          <TooltipContent side="bottom">Toggle sidebar</TooltipContent>
        </Tooltip>
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb className="min-w-0">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="truncate max-w-[10rem] sm:max-w-[24rem]">
                {title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-3">
        {/* Timer */}
        {duration > 0 && (
          <>
            <Timer
              duration={duration}
              isActive={isTimerActive}
              onComplete={onTimerComplete}
              onReset={onResetTimer}
              className="hidden sm:flex"
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={onToggleTimer}
                  aria-label={isTimerActive ? "Pause timer" : "Start timer"}
                  className="size-8"
                >
                  {isTimerActive ? <Pause className="size-4" /> : <Play className="size-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {isTimerActive ? "Pause timer" : "Start timer"}
              </TooltipContent>
            </Tooltip>
          </>
        )}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={onPrevious}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              className="size-8"
            >
              <ArrowLeft className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Previous slide</TooltipContent>
        </Tooltip>
        <div className="text-sm tabular-nums text-muted-foreground min-w-[3rem] text-center">
          {totalSlides === 0 ? "-/-" : `${currentIndex + 1} / ${totalSlides}`}
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={onNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Next slide"
              className="size-8"
            >
              <ArrowRight className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Next slide</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleOverview}
              aria-label="Toggle overview mode"
              aria-pressed={isOverviewMode}
              className={cn("size-8", isOverviewMode && "bg-primary text-primary-foreground")}
            >
              <Grid3X3 className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {isOverviewMode ? "Exit overview" : "Show overview"}
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleWhiteboard}
              aria-label={isWhiteboardOpen ? "Close whiteboard" : "Open whiteboard"}
              aria-pressed={isWhiteboardOpen}
              className="size-8 text-foreground"
            >
              {isWhiteboardOpen ? <X className="size-4" /> : <Pencil className="size-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {isWhiteboardOpen ? "Close whiteboard" : "Open whiteboard"}
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleFullscreen}
              aria-label="Toggle fullscreen"
              className="size-8"
            >
              {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          </TooltipContent>
        </Tooltip>
        <Link href="/settings">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open settings" className="size-8">
                <Settings className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Open settings</TooltipContent>
          </Tooltip>
        </Link>
        <ThemeToggle className="size-8" />
      </div>
    </div>
  );
}
