import Link from "next/link";
import { listWorkshops } from "@/lib/workshops";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings } from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default async function Home() {
  const workshops = await listWorkshops();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header Bar */}
      <header className="bg-background border-b border-border">
        <div className="container mx-auto px-6 py-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Left side - Title */}
            <div className="flex flex-col">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Developer
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-[#F0D950] leading-tight">
                Workshops
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Master cutting-edge technologies through hands-on, interactive workshops designed by
                industry experts.
              </p>
            </div>

            {/* Right side - Icons */}
            <div className="flex items-center gap-3">
              <ThemeToggle className="rounded-full" />
              <Button
                asChild
                variant="outline"
                size="icon"
                className="rounded-full"
                aria-label="Open settings"
              >
                <Link href="/settings">
                  <Settings className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="icon"
                className="rounded-full"
                aria-label="Open GitHub repository"
              >
                <a
                  href="https://github.com/tobiasbueschel/developer-workshops"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open GitHub repository"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.112.82-.262.82-.582 0-.288-.01-1.053-.016-2.066-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.76-1.605-2.665-.303-5.467-1.333-5.467-5.93 0-1.31.47-2.38 1.237-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.236 1.91 1.236 3.22 0 4.61-2.807 5.624-5.48 5.92.43.37.815 1.1.815 2.22 0 1.604-.015 2.896-.015 3.29 0 .323.217.7.826.58C20.565 21.796 24 17.297 24 12 24 5.37 18.63 0 12 0z" />
                  </svg>
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16 md:px-8 flex-1">
        <main className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {workshops.map((w) => (
            <Link key={w.id} href={`/workshops/${encodeURIComponent(w.id)}`} className="group">
              <Card className="h-full hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:-translate-y-1 relative overflow-hidden">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {w.title}
                  </CardTitle>
                  {w.description && (
                    <CardDescription className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {w.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="pt-0 flex flex-col h-full">
                  {/* Spacer to push duration and tags to bottom */}
                  <div className="flex-1" />

                  {/* Duration above tags at bottom */}
                  {w.duration && (
                    <div className="mb-2 flex items-center gap-1">
                      <div className="h-3 w-3 rounded-full bg-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {typeof w.duration === "number" ? `${w.duration} min` : w.duration}
                      </span>
                    </div>
                  )}

                  {/* Tags at bottom */}
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(w.tags) && w.tags.length > 0 ? (
                      w.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <Badge variant="outline" className="text-xs font-mono">
                        {w.id}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </main>
      </div>

      {/* Copyright notice - positioned at the very bottom */}
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-6 md:px-8">
          <div className="text-center text-sm text-muted-foreground">
            © 2025{" "}
            <a
              href="https://github.com/tobiasbueschel"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline decoration-dotted underline-offset-4"
            >
              @tobiasbueschel
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
