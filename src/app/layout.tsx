import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { BODY } from "@/styles/layout";

export const metadata: Metadata = {
  title: "PokeBoo",
  description: "Search and explore Pokemon",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={BODY}>{children}</body>
    </html>
  );
}
