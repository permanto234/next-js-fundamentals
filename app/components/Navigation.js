import Link from "next/link";
import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={styles.navigation}>
      <Link href="/" className={styles.brand}>Next.js Course</Link>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>Home</Link>
        <Link href="/pages" className={styles.link}>Posts</Link>
        <Link href="/about" className={styles.link}>About</Link>
      </div>
    </nav>
  );
}
