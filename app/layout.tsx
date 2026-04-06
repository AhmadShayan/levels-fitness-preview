import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://levels-fitness-preview.vercel.app"),
  title: "Levels Fitness Studio · Johar Town Lahore",
  description: "Levels Fitness Studio in Johar Town — a boutique training studio for strength, conditioning and personal coaching. Rated 4.5★ by 153 members.",
  openGraph: {
    title: "Levels Fitness Studio · Johar Town Lahore",
    description: "Boutique fitness studio in Johar Town, Lahore.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
