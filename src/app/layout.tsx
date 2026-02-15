import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import { LanguageProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TomTor AI — IB Math Tutor for AISB",
  description:
    "AI-powered math tutoring for IB students at the American International School of Budapest. Practice problems, step-by-step solutions, and personalized help.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <Sidebar />
          <main className="md:ml-64 min-h-screen">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
