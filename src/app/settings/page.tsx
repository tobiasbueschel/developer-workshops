import { Metadata } from "next";
import SettingsPage from "@/components/settings/SettingsPage";

export const metadata: Metadata = {
  title: "Settings - Workshops",
  description: "Configure your workshop presentation settings",
};

export default function Page() {
  return <SettingsPage />;
}
