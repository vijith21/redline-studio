import { Sora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GooFilter from "@/components/GooFilter";
import { site } from "@/data/site";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  title: { default: `${site.name} | Design, Branding and Web Development`, template: `%s | ${site.name}` },
  description: "Redline Studio is a design agency that creates brands, websites and digital campaigns.",
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <GooFilter />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
