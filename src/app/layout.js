import SkipLink from "@/components/layout/SkipLink";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata = {
  title: "Cyber Safety Hub — Parent-First Online Safety",
  description:
    "Practical guidance for Australian families on scams, grooming, sextortion, privacy settings, and home device safety. Built by Griffith University Group 18.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <body className="min-h-screen flex flex-col">
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
