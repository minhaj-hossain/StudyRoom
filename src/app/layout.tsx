import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Shell from "@/components/layout/Shell";
import MotionProvider from "@/components/providers/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MJ Academy | Professional Education Dashboard",
  description: "Learn Smarter, Not Harder. A futuristic academic platform for Class 9 and 10 students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} scroll-smooth`}>
      <body className="antialiased">
        <MotionProvider>
          <Shell>
            {children}
          </Shell>
        </MotionProvider>
      </body>
    </html>
  );
}
