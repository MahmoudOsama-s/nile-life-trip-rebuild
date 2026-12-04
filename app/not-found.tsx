import Link from "next/link";

export default function NotFound() {
  return (
    <main className="space-y-4 p-6 text-center">
      <h1 className="text-3xl font-bold text-nile">Page not found</h1>
      <p className="text-gray-600">Sorry, this page does not exist.</p>
      <Link
        href="/"
        className="inline-block rounded-full bg-gold px-6 py-2 font-bold text-nile"
      >
        Back to home
      </Link>
    </main>
  );
}
