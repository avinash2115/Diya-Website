import "./globals.css";
import type { Metadata } from "next";
import AppSplash from "../components/AppSplash";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Software, Data, Cloud & Industrial Technology`,
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppSplash />
        {children}
      </body>
    </html>
  );
}
