import { Manrope, Outfit, Playfair_Display } from "next/font/google";
import { Toaster } from "react-hot-toast";
import MotionProvider from "./components/MotionProvider";
import { site } from "./data/site";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Playfair_Display({ subsets: ["latin"], style: ["italic"], variable: "--font-serif", display: "swap" });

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
  themeColor: "#f7fcfb",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#13302d",
              border: "1px solid #dcefec",
              borderRadius: "9999px",
              fontSize: "0.875rem",
            },
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
