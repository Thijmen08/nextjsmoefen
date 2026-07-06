import Link from "next/link";
import { verifySession } from "@/app/lib/dal";
import { prisma } from "@/src/lib/prisma";

export default async function HomePage() {
  const session = await verifySession();

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      name: true,
      email: true,
      role: true,
      enrollments: {
        select: { course: { select: { id: true, name: true } }, grade: true },
      },
      taughtCourses: { select: { id: true, name: true } },
    },
  });

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-2xl font-semibold mb-2">Welkom, {user.name}</h1>
      <p className="text-sm text-zinc-600 mb-8">
        Ingelogd als <strong>{user.role}</strong> ({user.email})
      </p>

      {user.role === "STUDENT" && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Mijn cursussen</h2>
          {user.enrollments.length === 0 ? (
            <p className="text-sm text-zinc-600">
              Je bent nog niet ingeschreven.{" "}
              <Link href="/courses" className="underline">
                Bekijk cursussen
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-1">
              {user.enrollments.map((e) => (
                <li key={e.course.id}>
                  <Link
                    href={`/courses/${e.course.id}`}
                    className="underline"
                  >
                    {e.course.name}
                  </Link>{" "}
                  — cijfer:{" "}
                  {e.grade === null ? "nog geen" : e.grade.toFixed(1)}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {user.role === "DOCENT" && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-2">
            Cursussen die ik geef
          </h2>
          {user.taughtCourses.length === 0 ? (
            <p className="text-sm text-zinc-600">
              Nog geen cursussen.{" "}
              <Link href="/courses/new" className="underline">
                Cursus aanmaken
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-1">
              {user.taughtCourses.map((c) => (
                <li key={c.id}>
                  <Link href={`/courses/${c.id}`} className="underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {user.role === "ADMIN" && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Admin</h2>
          <Link href="/admin/users" className="underline">
            Gebruikers beheren
          </Link>
        </section>
      )}
    </div>
  );
}
