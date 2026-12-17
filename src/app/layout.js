import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { Toaster } from "react-hot-toast";
import MotionProvider from "./components/MotionProvider";
import { site } from "./data/site";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

// Netlify sets URL to the site's address during its build, so share cards point at the live site.
const siteUrl = process.env.URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: siteUrl,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#0b1120",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#16223a",
              color: "#e6edf7",
              border: "1px solid #2c3c5a",
              borderRadius: "0.75rem",
              fontSize: "0.875rem",
            },
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
