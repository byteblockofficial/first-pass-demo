import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://first-pass-driving.vercel.app"),
  title: { default: "First Pass Driving School | Stockport", template: "%s | First Pass Driving School" },
  description: "DVSA approved driving instructor in Stockport. 94% first-time pass rate. Manual, automatic, intensive courses. Call 0161 000 0007.",
  openGraph: { siteName: "First Pass Driving School", locale: "en_GB", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">Skip to main content</a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
