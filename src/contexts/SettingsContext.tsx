"use client";

import { createContext, useCallback, useContext } from "react";
import { useLocalStorage } from "usehooks-ts";

export type Settings = {
  autoStartTimer: boolean;
  showAgenda: boolean;
};

const defaultSettings: Settings = {
  autoStartTimer: false,
  showAgenda: true,
};

type SettingsContextType = {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  resetSettings: () => void;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings, removeSettings] = useLocalStorage<Settings>(
    "workshop-settings",
    defaultSettings,
    {
      initializeWithValue: true,
    },
  );

  const updateSettings = useCallback(
    (newSettings: Partial<Settings>) => {
      setSettings((prev) => ({ ...prev, ...newSettings }));
    },
    [setSettings],
  );

  const resetSettings = useCallback(() => {
    removeSettings();
  }, [removeSettings]);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
