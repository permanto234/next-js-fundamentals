import Link from "next/link";
import Navigation from "./components/Navigation";
import Button from "./components/Button";
import AppLayout from "./components/AppLayout";
import Alert from "./components/Alert";
import ProfileCard from "./components/ProfileCard";
import ContactForm from "./components/ContactForm";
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
          <section className="w-full space-y-4" aria-labelledby="profiles-heading">
            <h2 id="profiles-heading" className="text-lg font-bold text-white">
              Meet the team
            </h2>
            <div className="grid w-full gap-5 md:grid-cols-2">
              <ProfileCard
                name="Aino Korhonen"
                role="Product Designer"
                email="aino@example.com"
                location="Helsinki, Finland"
                initials="AK"
                accentColor="#7c3aed"
                available
                featured
              />
              <ProfileCard
                name="Leo Nieminen"
                role="Frontend Developer"
                email="leo@example.com"
                location="Tampere, Finland"
                initials="LN"
                accentColor="#0891b2"
              />
            </div>
          </section>
          <section className="w-full space-y-4" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-lg font-bold text-white">
              Contact us
            </h2>
            <ContactForm />
          </section>
          <Link href="/about" className={styles.link}>
            Go to About Page
          </Link>
          <Button>Click me!</Button>
        </main>
      </div>
    </AppLayout>
  );
}
