import { Suspense } from "react";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="w-full max-w-sm">
        <h1 className="mb-3 text-center text-3xl font-medium">
          Welcome back
        </h1>

        <p className="mb-10 text-center text-sm text-white/50">
          Login to your Vercel Store account.
        </p>

        <Suspense fallback={<p>Loading...</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}