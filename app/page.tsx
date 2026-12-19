import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Customi titteli tähän</h1>
      <p>
        Ja tähän tekstiä. Olen käynyt jo niin monta koodauksen alkeiskurssia, että olen jo aivan loppu.
        Toivottavasti tämä kurssi on ihana ja en kyllästy kuoliaaksi :D
      </p>
      <Link href="/about">Go to About Page</Link>
    </main>
  );
}
