// Ambient module declarations to satisfy type resolution in the app.
// These modules are present at runtime but may not ship TypeScript types in this environment.

declare module "streamdown" {
  // Minimal module typing for runtime component
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  import type * as React from "react";
  export const Streamdown: React.ComponentType<{
    className?: string;
    components?: Record<string, React.ComponentType<unknown>>;
    children?: React.ReactNode;
  }>;
}

declare module "framer-motion" {
  // Deliberately loose to avoid heavy type dependency
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const AnimatePresence: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const motion: any;
}

declare module "lucide-react" {
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  import type * as React from "react";
  export type Icon = React.ComponentType<React.SVGProps<SVGSVGElement>>;
  export const ArrowLeft: Icon;
  export const ArrowRight: Icon;
  export const Maximize2: Icon;
  export const Minimize2: Icon;
  export const Home: Icon;
  export const Settings: Icon;
  export const Play: Icon;
  export const Pause: Icon;
  export const Grid3X3: Icon;
  export const Pencil: Icon;
  export const X: Icon;
  export const ListCollapse: Icon;
}
