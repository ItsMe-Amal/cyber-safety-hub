import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import SkipLink from "@/components/layout/SkipLink";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import DesktopSidebar from "@/components/layout/DesktopSidebar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Cyber Safety Hub — Parent-First Online Safety",
  description:
    "Practical guidance for Australian families on scams, grooming, sextortion, privacy settings, and home device safety. Built by Griffith University Group 18.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${jakarta.variable} ${mono.variable}`}>
      <body className="csh">
        <SkipLink />
        {/* Mobile: top header only, bottom nav fixed.
            Desktop: sidebar nav, no header chrome. */}
        <div className="md:flex md:min-h-screen">
          <DesktopSidebar />
          <div className="md:flex-1 md:flex md:flex-col md:min-w-0">
            <Header />
            <main id="main-content" className="md:flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}