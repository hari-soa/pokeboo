import { Html, Head, Main, NextScript } from "next/document";
import { BODY } from "@/styles/layout";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="description"
          content="Search the National Pokédex by name or number."
        />
      </Head>
      <body className={BODY}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
