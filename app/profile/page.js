export default async function ProfilePage() {
  const response = await fetch("http://localhost:3000/api/profile", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load profile");
  }

  const user = await response.json();
  console.log('Rendering profile on server') 
  return (
    <main>
      <h1>Welcome, {user.name}! You are {user.age} years old now.</h1>
    </main>
  );
}
