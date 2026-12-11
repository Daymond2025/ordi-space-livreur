import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationsProvider } from "@/components/notifications/Notifications";
import { EnregistrementServiceWorker } from "@/components/EnregistrementServiceWorker";
import { InviteInstallation } from "@/components/InviteInstallation";
import "./globals.css";
import { SuiviNavigation } from "@/lib/navigation";

// Police par défaut de toutes les plateformes OrdiSpace (Admin/Fournisseur/
// Coordinateur/Livreur/Client) : Roboto, repli Arial puis sans-serif.
const roboto = localFont({
  variable: "--font-roboto",
  src: [
    { path: "./fonts/roboto-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/roboto-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/roboto-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/roboto-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: [
    { path: "./fonts/geist-mono-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  title: "Ordi'Space Livreur",
  description: "Espace Livreur OrdiSpace.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Livreur",
  },
};

export const viewport: Viewport = {
  themeColor: "#1d63e0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${roboto.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-brand-ink md:bg-[linear-gradient(160deg,#eef3fb_0%,#e3e9f5_45%,#eef1f8_100%)]">
        <SuiviNavigation />
        <EnregistrementServiceWorker />
        <InviteInstallation nom="Ordi'Space Livreur" icone="/icons/icon-192.png" couleur="#1d63e0" />
        <AuthProvider>
          <NotificationsProvider>{children}</NotificationsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
