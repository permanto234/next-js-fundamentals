import Card from "@/app/components/Card";
import styles from "./post.module.css";

export default async function BlogPostPage() {
  const response = await fetch("http://localhost:3000/api/posts", {
    next: { revalidate: 10 },
  });

  if (!response.ok) {
    throw new Error("Failed to load posts");
  }

  const posts = await response.json();
  const timestamp = new Date().toISOString();

  return (
    <main className={styles.page}>
      <h1>Blog Post</h1>
      <p>Last updated: {timestamp}</p>
      <p>This is a blog post page.</p>

      <ul>
        {posts.map((post: { id: number; title: string }) => (
          <li key={post.id} className={styles.card}>
            <Card backgroundColor="lightblue">
              <h2>{post.title}</h2>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}
