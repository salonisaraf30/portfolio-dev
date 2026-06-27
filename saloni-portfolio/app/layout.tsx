import type { Metadata } from "next";
import { Fraunces, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import IDELayout from "@/components/layout/IDELayout";
import ChatBot from "@/components/features/ChatBot";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

const dmSans = DM_Sans({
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
      <body className={`${fraunces.variable} ${dmMono.variable} ${dmSans.variable}`}>
        <IDELayout>
          {children}
        </IDELayout>
        <ChatBot />
      </body>
    </html>
  );
}
