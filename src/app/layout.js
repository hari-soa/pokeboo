import "@/styles/globals.css";
import { BODY } from "@/styles/layout";

export const metadata = {
  title: "Pokédex",
  description: "Search the National Pokédex by name or number.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={BODY}>{children}</body>
    </html>
  );
}
