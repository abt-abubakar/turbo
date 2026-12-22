import RegisterForm from "@/features/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="w-full max-w-sm">
        <h1 className="mb-3 text-center text-3xl font-medium">
          Create an account
        </h1>

        <p className="mb-10 text-center text-sm text-white/50">
          Join Vercel Store and discover unique products.
        </p>

        <RegisterForm />
      </div>
    </main>
  );
}