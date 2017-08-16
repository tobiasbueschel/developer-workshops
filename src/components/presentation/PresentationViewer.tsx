"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CodeBlock, CodeBlockCopyButton } from "@/components/ai-elements/code-block";
import PresentationHeader from "@/components/presentation/PresentationHeader";
import Timer from "@/components/presentation/Timer";
import OverviewGrid from "@/components/presentation/OverviewGrid";
import WhiteboardOverlay from "@/components/presentation/WhiteboardOverlay";
import { splitSlides, extractAgendaFromMarkdown } from "@/lib/slides";
import { cn } from "@/lib/utils";
import { useSettings } from "@/contexts/SettingsContext";
import PresentationSidebar from "@/components/presentation/PresentationSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import type { ImperativePanelHandle } from "@/components/ui/resizable";
import ReactMarkdown from "react-markdown";

type WorkshopData = {
  id: string;
  title: string;
  description?: string;
  content: string;
  duration?: number | string;
  tags?: string[];
};

type Props = {
  workshopData: WorkshopData;
};

export default function PresentationViewer({ workshopData }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<ImperativePanelHandle | null>(null);
  const workshop = workshopData;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const [isOverviewMode, setIsOverviewMode] = useState<boolean>(false);
  const [isWhiteboardOpen, setIsWhiteboardOpen] = useState<boolean>(false);
  const { settings, updateSettings } = useSettings();
  const total = useMemo(
    () => (workshop ? splitSlides(workshop.content).slides.length : 0),
    [workshop],
  );

  // Auto-start timer if enabled in settings
  useEffect(() => {
    if (workshop && settings.autoStartTimer) {
      setIsTimerActive(true);
    }
  }, [workshop, settings.autoStartTimer]);

  const slides = useMemo(() => {
    if (!workshop) return [] as string[];
    const result = splitSlides(workshop.content).slides;
    console.log("Slides loaded:", result.length, "workshop:", workshop.title);
    return result;
  }, [workshop]);

  const agenda = useMemo(() => {
    if (!workshop) return [] as ReturnType<typeof extractAgendaFromMarkdown>;
    return extractAgendaFromMarkdown(workshop.content);
  }, [workshop]);

  const hasAgenda = agenda.length > 0;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (slides.length === 0) return;
      const bounded = Math.max(0, Math.min(slides.length - 1, nextIndex));
      setDirection(bounded > currentIndex ? 1 : -1);
      setCurrentIndex(bounded);
    },
    [slides.length, currentIndex],
  );

  const goNext = useCallback(() => {
    if (isWhiteboardOpen) setIsWhiteboardOpen(false);
    goTo(currentIndex + 1);
  }, [goTo, currentIndex, isWhiteboardOpen]);
  const goPrev = useCallback(() => {
    if (isWhiteboardOpen) setIsWhiteboardOpen(false);
    goTo(currentIndex - 1);
  }, [goTo, currentIndex, isWhiteboardOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // Don't handle navigation keys when overview/whiteboard is open
      if (isOverviewMode || isWhiteboardOpen) {
        if (e.key === "o" || e.key === "O") {
          e.preventDefault();
          setIsOverviewMode(false);
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(slides.length - 1);
      } else if (e.key === "o" || e.key === "O") {
        e.preventDefault();
        setIsOverviewMode(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, goTo, slides.length, isOverviewMode, isWhiteboardOpen]);

  const toggleFullscreen = useCallback(async () => {
    const elem = containerRef.current;
    if (!elem) return;
    if (!document.fullscreenElement) {
      await elem.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    function onFsChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Parse duration from workshop metadata
  const duration = useMemo(() => {
    if (!workshop) return 0;
    const durationStr = workshop.duration as unknown;
    if (typeof durationStr === "number") return durationStr;
    if (typeof durationStr === "string") {
      const match = durationStr.match(/(\d+)/);
      return match ? Number.parseInt(match[1], 10) : 0;
    }
    return 0;
  }, [workshop]);

  const handleTimerComplete = useCallback(() => {
    setIsTimerActive(false);
    // You could add a notification or alert here
    console.log("Timer completed!");
  }, []);

  const toggleTimer = useCallback(() => {
    setIsTimerActive((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsTimerActive(false);
    // Timer will reset when isActive becomes false and then true again
    setTimeout(() => setIsTimerActive(true), 100);
  }, []);

  const toggleOverview = useCallback(() => {
    setIsOverviewMode((prev) => !prev);
  }, []);

  const toggleWhiteboard = useCallback(() => {
    setIsWhiteboardOpen((prev) => !prev);
  }, []);

  const toggleAgenda = useCallback(() => {
    updateSettings({ showAgenda: !settings.showAgenda });
  }, [settings.showAgenda, updateSettings]);

  // Keyboard shortcuts for full-screen and sidebar toggle
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // Handle Command + Enter for full-screen toggle
      if (e.metaKey && e.key === "Enter") {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      // Handle Command + S for sidebar toggle
      if (e.metaKey && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        toggleAgenda();
        return;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleFullscreen, toggleAgenda]);

  // Keep resizable left panel in sync with settings/agenda state
  useEffect(() => {
    const panel = leftPanelRef.current;
    if (!panel) return;
    try {
      // Collapse when hidden or no agenda; expand otherwise
      if (!settings.showAgenda || !hasAgenda) {
        // @ts-expect-error library imperative API
        panel.collapse?.();
      } else {
        // @ts-expect-error library imperative API
        panel.expand?.();
      }
    } catch {}
  }, [settings.showAgenda, hasAgenda]);

  // Let SidebarTrigger toggle the resizable panel via settings flag
  useEffect(() => {
    function onToggle() {
      updateSettings({ showAgenda: !settings.showAgenda });
    }
    window.addEventListener("workshop:toggleSidebarPanel", onToggle as EventListener);
    return () =>
      window.removeEventListener("workshop:toggleSidebarPanel", onToggle as EventListener);
  }, [settings.showAgenda, updateSettings]);

  return (
    <div ref={containerRef} className="relative flex-1 flex">
      <SidebarProvider className="h-full w-full">
        <ResizablePanelGroup
          direction="horizontal"
          className="min-h-screen w-full"
          id="presentation-panel-group"
        >
          {hasAgenda && (
            <>
              <ResizablePanel
                ref={leftPanelRef}
                defaultSize={25}
                minSize={15}
                maxSize={25}
                collapsible
                collapsedSize={0}
                id="sidebar-panel"
              >
                <PresentationSidebar
                  items={agenda}
                  currentIndex={currentIndex}
                  onSelect={goTo}
                  className="h-full w-full"
                  collapsible="none"
                />
              </ResizablePanel>
              <ResizableHandle withHandle />
            </>
          )}
          <ResizablePanel defaultSize={hasAgenda ? 75 : 100} minSize={70} id="main-content-panel">
            <div className="flex flex-col min-h-screen w-full">
              <PresentationHeader
                title={workshop?.title || "Loading..."}
                currentIndex={currentIndex}
                totalSlides={slides.length}
                duration={duration}
                isTimerActive={isTimerActive}
                isFullscreen={isFullscreen}
                isOverviewMode={isOverviewMode}
                isWhiteboardOpen={isWhiteboardOpen}
                isAgendaVisible={settings.showAgenda}
                onPrevious={goPrev}
                onNext={goNext}
                onToggleFullscreen={toggleFullscreen}
                onToggleTimer={toggleTimer}
                onResetTimer={resetTimer}
                onTimerComplete={handleTimerComplete}
                onToggleOverview={toggleOverview}
                onToggleWhiteboard={toggleWhiteboard}
                onToggleAgenda={toggleAgenda}
              />

              {/* Mobile Timer */}
              {duration > 0 && (
                <div className="sm:hidden px-6 py-2 border-b border-border/50 bg-background/95 backdrop-blur-md">
                  <Timer
                    duration={duration}
                    isActive={isTimerActive}
                    onComplete={handleTimerComplete}
                    onReset={resetTimer}
                    className="w-full justify-center"
                  />
                </div>
              )}

              <div className="flex-1 relative overflow-hidden bg-background flex">
                <div className="relative flex-1">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={currentIndex}
                      custom={direction}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      variants={slideVariants}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        mass: 0.5,
                      }}
                      className="absolute inset-0 p-8 md:p-12 lg:p-16 flex items-center justify-center"
                    >
                      <article
                        className={cn(
                          "markdown-body flex flex-col justify-start w-full h-full min-h-0 mx-auto",
                          "bg-card/80 backdrop-blur-sm text-card-foreground shadow-2xl shadow-primary/5 rounded-2xl border border-border/50",
                          "p-8 md:p-12 lg:p-16 overflow-hidden",
                        )}
                      >
                        {/* TODO: need to switch back to streamdown once we have a way to handle images and links */}
                        {slides.length > 0 ? (
                          <div className="flex h-full min-h-0 flex-col overflow-hidden">
                            <ReactMarkdown components={markdownComponents}>
                              {slides[currentIndex]}
                            </ReactMarkdown>
                          </div>
                        ) : (
                          // <Streamdown
                          //   className="prose prose-neutral dark:prose-invert max-w-none"
                          //   components={markdownComponents}
                          //   defaultOrigin="http://localhost:3000"
                          //   allowedImagePrefixes={["*"]}
                          //   allowedLinkPrefixes={["*"]}
                          // >
                          //   {slides[currentIndex]}
                          // </Streamdown>
                          <div className="text-center text-muted-foreground">
                            <p>Loading slides...</p>
                            <p>
                              Slides: {slides.length}, Current: {currentIndex}
                            </p>
                          </div>
                        )}
                      </article>
                    </motion.div>
                  </AnimatePresence>

                  {/* Whiteboard Overlay */}
                  {isWhiteboardOpen && (
                    <WhiteboardOverlay onClose={() => setIsWhiteboardOpen(false)} />
                  )}
                </div>
              </div>

              {/* Overview Mode */}
              {isOverviewMode && (
                <OverviewGrid
                  slides={slides}
                  currentIndex={currentIndex}
                  onSlideSelect={goTo}
                  onClose={() => setIsOverviewMode(false)}
                />
              )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </SidebarProvider>
    </div>
  );
}

const slideVariants = {
  enter: (direction: 1 | -1) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: 1 | -1) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
    scale: 0.98,
  }),
};

// Using a loose component map type to satisfy the Streamdown components prop
// while keeping our internal component props typed.
const markdownComponents = {
  img: ((props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      className={cn(
        "max-w-full max-h-[65vh] w-auto h-auto mx-auto object-contain",
        props.className,
      )}
      alt={props.alt || ""}
    />
  )) as unknown as React.ComponentType<unknown>,
  a: ((props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      className={cn("underline decoration-dotted", props.className)}
      target="_blank"
      rel="noreferrer"
    />
  )) as unknown as React.ComponentType<unknown>,
  // Always treat <code> here as inline to avoid placing block elements inside <p>
  code: (({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className={cn("px-1 py-0.5 rounded bg-muted text-muted-foreground", className)}
    >
      {children}
    </code>
  )) as unknown as React.ComponentType<unknown>,
  // Handle fenced code blocks by overriding the outer <pre>
  pre: (({ children }: React.HTMLAttributes<HTMLPreElement>) => {
    const child = Array.isArray(children) ? children[0] : children;
    type ChildWithProps = {
      props?: { className?: string; children?: unknown };
    };
    const withProps = (child ?? {}) as ChildWithProps;
    const className = withProps.props?.className || "";
    const languageMatch = /(?:^|\s)language-([\w-]+)/.exec(className);
    const language = languageMatch?.[1] || "text";
    const raw = withProps.props?.children ?? "";
    const content = String(
      Array.isArray(raw as unknown[]) ? (raw as unknown[]).join("") : (raw as string),
    );
    return (
      <div className="my-4">
        <CodeBlock code={content.replace(/\n$/, "")} language={language} showLineNumbers={true}>
          <CodeBlockCopyButton />
        </CodeBlock>
      </div>
    );
  }) as unknown as React.ComponentType<unknown>,
} satisfies Record<string, React.ComponentType<unknown>>;
