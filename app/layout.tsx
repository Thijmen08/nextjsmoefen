import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/app/ui/nav";
import ToetsPicker from "@/app/ui/toets-picker";
import TipsDialog from "@/app/ui/tips-dialog";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eindtoets School",
  description: "Next.js 16 + Prisma 7 exam base project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900">
        <Nav />
        <main className="flex-1">{children}</main>
        <ToetsPicker />
        <TipsDialog />
      </body>
    </html>
  );
}
