import Link from "next/link";
import LoginForm from "@/app/ui/login-form";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto py-12 px-6">
      <h1 className="text-2xl font-semibold mb-6">Inloggen</h1>
      <LoginForm />
      <p className="mt-6 text-sm">
        Nog geen account?{" "}
        <Link href="/signup" className="underline">
          Registreren
        </Link>
      </p>
    </div>
  );
}
