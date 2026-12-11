import "./globals.css";

export const metadata = {
  title: "Pokedex",
  description:
    "Explore every Pokemon with a modern Next.js Pokedex powered by PokeAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
