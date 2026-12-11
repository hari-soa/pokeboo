import Head from "next/head";
import PokedexApp from "@/components/PokedexApp";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Pokédex</title>
      </Head>
      <main>
        <PokedexApp />
      </main>
    </>
  );
}
