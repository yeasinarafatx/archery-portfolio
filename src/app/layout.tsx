import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0b0d",
};

export const metadata: Metadata = {
  title: "Yeasin Arafat | Archer, Sports Science Researcher, Level 1 Coach",
  description:
    "Portfolio of Yeasin Arafat: archery video resume, shooting footage, Archer Target app, achievements and roadmap.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased font-sans overflow-x-hidden">
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
