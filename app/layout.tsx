import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlantic — Premium Craft Soda",
  description: "Craft soda for the dangerously thirsty. 4 bold flavors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${ibmPlexMono.variable} ${inter.variable}`}
    >
      <body
        className="antialiased overflow-hidden"
        style={{ background: "#FF6B9D", padding: "16px 16px 24px 16px", minHeight: "100vh", boxSizing: "border-box" }}
      >
        {children}
      </body>
    </html>
  );
}
