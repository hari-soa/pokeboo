import { Html, Head, Main, NextScript } from "next/document";
import { BODY } from "@/styles/layout";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="description"
          content="Explore every Pokemon with a modern Next.js Pokedex powered by PokeAPI"
        />
      </Head>
      <body className={BODY}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
