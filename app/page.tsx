import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold mb-4">Home</h1>
      <Link className="underline" href="/dashboard">
        Go to Dashboard
      </Link>
    </main>
  );
}
