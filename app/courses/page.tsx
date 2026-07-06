import Link from "next/link";
import { verifySession } from "@/app/lib/dal";
import { prisma } from "@/src/lib/prisma";
import CourseFilter from "@/app/courses/course-filter";

export default async function CoursesPage() {
  const session = await verifySession();

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      docent: { select: { name: true } },
      _count: { select: { enrollments: true } },
    },
  });

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="text-2xl font-semibold">Cursussen</h1>
        {(session.role === "DOCENT" || session.role === "ADMIN") && (
          <Link
            href="/courses/new"
            className="rounded bg-black text-white px-3 py-1 text-sm"
          >
            Nieuwe cursus
          </Link>
        )}
      </div>

      <CourseFilter
        courses={courses.map((c) => ({
          id: c.id,
          name: c.name,
          description: c.description,
          docentName: c.docent.name,
          enrollmentCount: c._count.enrollments,
        }))}
      />
    </div>
  );
}
