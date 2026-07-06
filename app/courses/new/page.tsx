import { requireRole } from "@/app/lib/dal";
import { createCourse } from "@/app/actions/courses";
import { Category } from "@/src/generated/prisma/enums";


export default async function NewCoursePage() {
  await requireRole("DOCENT", "ADMIN");

  return (
    <div className="max-w-md mx-auto py-10 px-6">
      <h1 className="text-2xl font-semibold mb-6">Nieuwe cursus</h1>

      <form action={createCourse} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm">Naam</span>
          <input
            name="name"
            required
            className="border rounded px-2 py-1"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm">Beschrijving</span>
          <textarea
            name="description"
            required
            rows={4}
            className="border rounded px-2 py-1"
          />
        </label>
        <select
                            name="category"
                            defaultValue={u.category}
                            className="border rounded px-2 py-1"
                          >
                            {Object.values(Category).map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
        <button
          type="submit"
          className="rounded bg-black text-white px-3 py-2"
        >
          Aanmaken
        </button>
      </form>
    </div>
  );
}
