import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import { Particles } from "@/components/ui/particles";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Md Siam Kazi | Full Stack Developer",
  description:
    "Full Stack Developer specializing in building fast, accessible, and delightful web experiences with Next.js, React, TypeScript, and modern web technologies.",
  keywords: [
    "developer",
    "portfolio",
    "full stack",
    "web developer",
    "Next.js",
    "React",
    "TypeScript",
  ],
  openGraph: {
    title: "Md Siam Kazi | Full Stack Developer",
    description:
      "Full Stack Developer specializing in building fast, accessible, and delightful web experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Siam Kazi | Full Stack Developer",
    description:
      "Full Stack Developer specializing in building fast, accessible, and delightful web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "caJFDD9AeblLtj9TE8k1qaiyijMlNPld7xbGZ47XL04",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.classList.add(theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
        <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <div className="relative flex min-h-screen flex-col">
              
              <div className="relative z-10">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </div>
          </SmoothScrollProvider>
          <Particles
                className="fixed inset-0 -z-3"
                quantity={1000}
                staticity={8}
                ease={60}
                size={0.5}
                color="#3b82f6"
              />
        </ThemeProvider>
      </body>
    </html>
  );
}