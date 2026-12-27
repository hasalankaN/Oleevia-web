import React from "react";

import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import "./globals.css";
import "@/public/icons.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { StorefrontBootstrapBridge } from "@/components/providers/StorefrontBootstrapBridge";

export const metadata: Metadata = {
  title: "Oleeviya Clothing — Find Your Everyday Elegance",
  description: "Oleeviya Clothing storefront and admin portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <QueryProvider>
            <StorefrontBootstrapBridge />
            {children}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

