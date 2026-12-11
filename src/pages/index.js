import Head from "next/head";
import PokedexApp from "@/components/PokedexApp";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Pokedex</title>
      </Head>
      <main>
        <PokedexApp />
      </main>
    </>
  );
}
