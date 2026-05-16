import type { Metadata } from "next";
import "./globals.css";
import "./components.css";
import "./three-panel.css";

export const metadata: Metadata = {
  title: "OutReach AI Pro - Cold Email & LinkedIn DM Generator",
  description: "AI-powered outreach message generator for software engineers. Create personalized cold emails, LinkedIn DMs, and referral requests using GPT-4, Claude, Gemini, or Bedrock.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
