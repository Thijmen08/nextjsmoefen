"use client";

import { useActionState } from "react";
import { signup } from "@/app/actions/auth";

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <form action={action} className="flex flex-col gap-3 max-w-sm">
      {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}

      <label className="flex flex-col gap-1">
        <span className="text-sm">Naam</span>
        <input
          name="name"
          placeholder="Je naam"
          className="border rounded px-2 py-1"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm">E-mail</span>
        <input
          name="email"
          type="email"
          placeholder="je@email.nl"
          className="border rounded px-2 py-1"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm">Wachtwoord</span>
        <input
          name="password"
          type="password"
          className="border rounded px-2 py-1"
        />
      </label>

      <button
        disabled={pending}
        type="submit"
        className="rounded bg-black text-white px-3 py-2 disabled:opacity-50"
      >
        {pending ? "Bezig..." : "Registreren"}
      </button>
    </form>
  );
}
