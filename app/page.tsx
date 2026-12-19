import Link from "next/link";
import Navigation from "./components/Navigation";
import styles from "./home/home.module.css";

export default function Home() {
  return (
    <>
      <Navigation />
      <div className={styles.page}>
        <main className={styles.main}>
          <h1 className={styles.title}>Customi titteli tähän</h1>
          <p className={styles.description}>
            Ja tähän tekstiä. Olen käynyt jo niin monta koodauksen alkeiskurssia, että olen jo aivan loppu.
            Toivottavasti tämä kurssi on ihana ja en kyllästy kuoliaaksi :D
          </p>
          <Link href="/about" className={styles.link}>
            Go to About Page
          </Link>
        </main>
      </div>
    </>
  );
}
