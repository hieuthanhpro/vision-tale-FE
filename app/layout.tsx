import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vision Tale - Your Story, Animated",
  description: "Turn your imagination into animated stories with AI-powered video generation",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✨</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {children}
      </body>
    </html>
  );
}
