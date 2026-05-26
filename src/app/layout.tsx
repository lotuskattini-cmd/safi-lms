import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";
import { AuthGuard } from "@/components/layout/AuthGuard";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "SAFI LMS — Learn. Grow. Serve Excellence.",
  description: "SAFI Desserts employee training platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${playfair.variable} ${notoArabic.variable} min-h-full font-sans antialiased`}
      >
        <AppProviders>
          <AuthGuard>{children}</AuthGuard>
        </AppProviders>
      </body>
    </html>
  );
}
