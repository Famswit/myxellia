import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import CssBaseline from "@mui/material/CssBaseline";
import ThemeRegistry from "@/lib/ThemeRegistry";

const euclidCircularB = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-euclid",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Myxellia Dashboard",
  description: "Real Estate Dashboard",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: "Euclid Circular B", "Helvetica", "Arial", sans-serif;
  --font-euclid: ${euclidCircularB.variable};
}
        `}</style>
      </head>
      <body className={euclidCircularB.variable}>
        <ThemeRegistry>
          <CssBaseline />
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
