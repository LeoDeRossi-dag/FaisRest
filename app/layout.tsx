import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { AppThemeProvider } from "./theme-provider";
import { ScrollProgress } from "./ScrollProgress";
import { CursorGlow } from "./CursorGlow";

const headingFont = Playfair_Display({
  variable: "--font-heading",
  weight: ["500", "600", "700"],
  subsets: ["latin", "cyrillic"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  weight: ["400", "500", "600"],
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Fais rest — Вкус Европы и традиции Дагестана",
  description:
    "Fais rest — ресторан в стиле «modern ethnic» с дагестанской и европейской кухней, завтраками и банкетами до 60 гостей.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
      >
        <AppThemeProvider>
          <ScrollProgress />
          <CursorGlow />
          {children}
        </AppThemeProvider>
      </body>
    </html>
  );
}
