import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          404 Error
        </p>

        <h1 className="mt-4 text-3xl font-medium tracking-tight">
          Product Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
          The item you are looking for does not exist or is no longer available.
        </p>

        <Link
          href="/"
          className="mt-8 bg-white px-8 py-4 text-sm font-medium uppercase tracking-wider text-black transition-colors hover:bg-white/80"
        >
          Return to Home Page
        </Link>
      </div>
    </main>
  );
}
