import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipToMain from "@/components/SkipToMain";
import { getAllPosts } from "@/lib/posts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lisa Furrow | A Memorial",
  description: "A collection of devotional writings sharing faith, hope, and encouragement from Lisa Furrow's journey.",
  keywords: ["Lisa Furrow", "memorial", "faith", "devotional", "Christian", "writings", "blog"],
  authors: [{ name: "Lisa Furrow Family" }],
  openGraph: {
    title: "Lisa Furrow | A Memorial",
    description: "A collection of devotional writings sharing faith, hope, and encouragement.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Get posts for search functionality
  const posts = getAllPosts();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col pt-16`}
      >
        <SkipToMain />
        <Header posts={posts} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
