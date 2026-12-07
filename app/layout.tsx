import { ReactNode } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Aleyo — Your AI Product Team",
  description: "Aleyo is an AI-powered platform that lets anyone design, build, and launch websites and apps in minutes.",
  keywords: ["AI", "website builder", "app builder", "no-code", "Aleyo"],
  openGraph: { title: "Aleyo — Your AI Product Team", description: "Design, build, and launch websites and apps in minutes.", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}