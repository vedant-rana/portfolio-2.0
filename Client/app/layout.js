import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Leo Carter | Developer Portfolio",
  description:
    "Hi! I'm Leo Carter — building digital experiences. From prototypes to production-ready systems, I turn ideas into scalable, user-focused products.",
  keywords: [
    "developer",
    "portfolio",
    "web development",
    "frontend",
    "react",
    "next.js",
  ],
  openGraph: {
    title: "Leo Carter | Developer Portfolio",
    description:
      "Building digital experiences with clean code and stunning design.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
