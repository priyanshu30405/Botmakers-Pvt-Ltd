import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "BOT LEAGUE - India's Ultimate Robotics Arena | BotMakers",
  description: "Build, Compete, and Rank in the National Ecosystem for Robotics Arena. Join the Bot League ecosystem as a competitor, judge, or volunteer.",
  keywords: ["Robotics Arena", "Bot League", "STEM India", "Robotics Competition", "BotMakers", "Robo Race", "Line Follower", "Robo War"],
  authors: [{ name: "BotMakers Tech" }],
  openGraph: {
    title: "BOT LEAGUE - India's Ultimate Robotics Arena",
    description: "Build, Compete, and Rank in the National Ecosystem for Robotics Arena.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${outfit.variable} font-sans bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
