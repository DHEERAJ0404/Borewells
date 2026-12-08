import type { Metadata } from "next";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.businessName} | Borewell Drilling Services in ${siteConfig.cityPlaceholder}`,
  description:
    "Professional residential, agricultural, and commercial borewell drilling services, hydraulic rigs, groundwater survey, and borewell flushing.",
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const PRIMARY_TAG_ID = ADS_ID || GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-800 antialiased">
        {PRIMARY_TAG_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${PRIMARY_TAG_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads-gtag" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${GA_ID ? `gtag('config', '${GA_ID}');` : ""}
                ${ADS_ID ? `gtag('config', '${ADS_ID}');` : ""}
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
