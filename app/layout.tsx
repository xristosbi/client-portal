import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { SeasonalProvider } from "@/components/seasonal/seasonal-provider";
import { Snowfall } from "@/components/seasonal/snowfall";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "CB Automations — Πύλη Πελατών",
    template: "%s | CB Automations",
  },
  description:
    "Η πύλη πελατών της CB Automations. Παρακολουθήστε τα έργα σας, τις πληρωμές και την επικοινωνία σας σε ένα σημείο.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes sets the class on <html> before
    // paint, which otherwise mismatches the server markup.
    <html lang="el" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SeasonalProvider>
            <Snowfall />
            {children}
            <Toaster richColors position="top-center" />
          </SeasonalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
