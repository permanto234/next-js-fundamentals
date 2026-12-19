import styles from "./AppLayout.module.css";

export default function AppLayout({ children }) {
  return (
    <div className={styles.layout}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
