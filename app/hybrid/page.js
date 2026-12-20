import Navigation from "../components/Navigation";

export default async function HybridPage() {
  const postsResponse = await fetch("http://localhost:3000/api/posts", {
    next: { revalidate: 60 },
  });
  const posts = await postsResponse.json();

  const profileResponse = await fetch("http://localhost:3000/api/profile", {
    cache: "no-store",
  });
  const profile = await profileResponse.json();

  return (
    <>
      <Navigation />
      <main className="min-h-[calc(100vh-72px)] bg-zinc-950 px-6 py-12 text-white">
        <div className="mx-auto max-w-5xl">
          <section className="rounded-xl border border-white/10 bg-zinc-900 p-6">
            <h1 className="mb-4 text-2xl font-bold">Posts</h1>
            <ul className="grid gap-3">
              {posts.map((post) => (
                <li key={post.id} className="rounded-lg bg-black/30 px-4 py-3">
                  {post.title}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 rounded-xl border border-white/10 bg-zinc-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">User details</h2>
            <p className="text-lg font-semibold">
              Welcome, {profile.name}!
            </p>
            <p className="text-lg font-semibold">
              Age: {profile.age}
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
