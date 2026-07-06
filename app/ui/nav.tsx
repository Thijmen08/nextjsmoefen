import Link from "next/link";
import { cookies } from "next/headers";
import { decrypt } from "@/app/lib/session";
import { logout } from "@/app/actions/auth";
import type { Role } from "@/src/generated/prisma/enums";

export default async function Nav() {
  const cookie = (await cookies()).get("session")?.value;
  const session = await decrypt(cookie);
  const role = session?.role as Role | undefined;

  return (
    <nav className="border-b bg-white">
      <div className="max-w-3xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex gap-4 text-sm">
          <Link href="/" className="font-semibold">
            School
          </Link>
          {role && (
            <>
              <Link href="/courses">Cursussen</Link>
              <Link href="/profile">Profiel</Link>
              {role === "ADMIN" && <Link href="/admin/users">Admin</Link>}
            </>
          )}
        </div>

        {role ? (
          <form action={logout}>
            <button type="submit" className="text-sm underline">
              Uitloggen
            </button>
          </form>
        ) : (
          <div className="flex gap-3 text-sm">
            <Link href="/login">Inloggen</Link>
            <Link href="/signup">Registreren</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
