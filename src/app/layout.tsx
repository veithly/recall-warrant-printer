import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recall-warrant-printer.veithly.workers.dev"),
  title: "Recall Warrant Printer",
  description: "Verify 1 recall notice before printing shelf hold labels in 60 seconds.",
  icons: {
    icon: "/brand/favicon.svg"
  },
  openGraph: {
    title: "Recall Warrant Printer",
    description: "Verify 1 recall notice before printing shelf hold labels in 60 seconds.",
    images: ["/brand/og.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
