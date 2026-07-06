import { requireRole } from "@/app/lib/dal";
import { prisma } from "@/src/lib/prisma";
import { updateUserRole } from "@/app/actions/admin";
import { Role } from "@/src/generated/prisma/enums";

export default async function AdminUsersPage() {
  await requireRole("ADMIN");

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, role: true },
  });

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-2xl font-semibold mb-6">Gebruikers beheren</h1>

      <table className="w-full text-sm">
        <thead className="text-left text-zinc-600">
          <tr>
            <th className="py-2">Naam</th>
            <th className="py-2">E-mail</th>
            <th className="py-2">Rol</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t">
              <td className="py-2">{u.name}</td>
              <td className="py-2">{u.email}</td>
              <td className="py-2">
                <form action={updateUserRole} className="flex gap-2">
                  <input type="hidden" name="userId" value={u.id} />
                  <select
                    name="role"
                    defaultValue={u.role}
                    className="border rounded px-2 py-1"
                  >
                    {Object.values(Role).map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="rounded border px-2 py-1"
                  >
                    Opslaan
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
