import Link from "next/link";
import SignupForm from "@/app/ui/signup-form";

export default function SignupPage() {
  return (
    <div className="max-w-md mx-auto py-12 px-6">
      <h1 className="text-2xl font-semibold mb-6">Account aanmaken</h1>
      <SignupForm />
      <p className="mt-6 text-sm">
        Heb je al een account?{" "}
        <Link href="/login" className="underline">
          Inloggen
        </Link>
      </p>
    </div>
  );
}
