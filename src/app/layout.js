import "@/styles/globals.css";
import { BODY } from "@/styles/layout";

export const metadata = {
  title: "Pokedex",
  description: "Search and explore Pokemon",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={BODY}>{children}</body>
    </html>
  );
}
