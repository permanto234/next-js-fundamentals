import Navigation from "../components/Navigation";

export default async function PostsPage() {
  const response = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load posts");
  }

  const posts = await response.json();

  return (
    <>
      <Navigation />
      <main className="min-h-[calc(100vh-72px)] flex items-center justify-center px-6 py-12 bg-zinc-950 text-white">
        <section className="w-full max-w-2xl">
          <h1 className="mb-5 text-4xl font-bold md:text-5xl">Posts</h1>
          <ul className="grid gap-3">
            {posts.map((post) => (
              <li
                key={post.id}
                className="rounded-xl border border-white/10 bg-zinc-900 px-5 py-4 text-zinc-100"
              >
                {post.title}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
