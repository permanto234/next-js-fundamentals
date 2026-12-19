import Card from "@/app/components/Card";
import styles from "./post.module.css";

export default function BlogPostPage() {
  return (
    <main className={styles.page}>
      <h1>Blog Post</h1>
      <p>This is a blog post page.</p>

      <div className={styles.card}>
        <Card backgroundColor="lightblue">
          <h2>Card Title</h2>
          <p>This is a card component.</p>
        </Card>
      </div>

      <div className={styles.card}>
        <Card backgroundColor="lightgreen">
          <h2>Another Card Title</h2>
          <p>Yet another card component.</p>
        </Card>
      </div>
    </main>
  );
}
