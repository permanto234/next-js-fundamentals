import Link from "next/link";
import Navigation from "./components/Navigation";
import Button from "./components/Button";
import AppLayout from "./components/AppLayout";
import Alert from "./components/Alert";
import styles from "./home/home.module.css";

export default function Home() {
  return (
    <AppLayout>
      <Navigation />
      <div className={styles.page}>
        <main className={styles.main}>
          <h1 className={styles.title}>Customi titteli tähän</h1>
          <p className={styles.description}>
            Ja tähän tekstiä. Olen käynyt jo niin monta koodauksen alkeiskurssia, että olen jo aivan loppu.
            Toivottavasti tämä kurssi on ihana ja en kyllästy kuoliaaksi :D
          </p>
          <Alert>Utility classes are styling this alert without a CSS module.</Alert>
          <Link href="/about" className={styles.link}>
            Go to About Page
          </Link>
          <Button>Click me!</Button>
        </main>
      </div>
    </AppLayout>
  );
}
