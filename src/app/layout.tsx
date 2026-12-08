import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

const title = "Sisters Hair & Beauty Salon | North Beach, Durban";
const description = "Your neighbourhood hair and beauty salon on Durban’s North Beach. Visit Sisters for hair styling, nails, pedicures, threading and makeup.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_ZA", siteName: "Sisters Hair & Beauty Salon" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}
