import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatBot from "@/components/features/ChatBot";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saloni Saraf | AI/ML Engineer | Portfolio",
  description:
    "MS Computer Science (AI) graduate from Stevens. Building multi-agent LLM pipelines, fine-tuning transformers, and shipping AI-powered production tools.",
  openGraph: {
    title: "Saloni Saraf | AI/ML Engineer",
    description:
      "Portfolio showcasing AI/ML engineering, software development, and data analysis.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saloni Saraf | AI/ML Engineer",
    description: "Multi-agent systems, transformer fine-tuning, production AI tools.",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${dmMono.variable} ${inter.variable}`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
