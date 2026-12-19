import Link from "next/link";
import Navigation from "../components/Navigation";

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <h1>About this course</h1>
        <p>This is the very first course you will have taken about Next.js.</p>
        <Link href="/">Go back to Home Page</Link>
      </main>
    </>
  );
}

