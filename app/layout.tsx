import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.DEPLOY_PRIME_URL || process.env.URL || "http://localhost:3000"),
  title: "Vivaan | The Royal Celebration",
  description: "Join Prasanth & Tharani Priya as they celebrate Vivaan's ear piercing ceremony on 25 December 2026 in Coimbatore.",
  openGraph: {
    title: "Vivaan | The Royal Celebration",
    description: "An invitation to celebrate a beautiful milestone.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Vivaan | The Royal Celebration", description: "An invitation to celebrate a beautiful milestone." },
};

export const viewport: Viewport = { themeColor: "#f6f0e5", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
