"use client";

import Link from "next/link";
import { useState } from "react";

type CourseRow = {
  id: string;
  name: string;
  description: string;
  docentName: string;
  enrollmentCount: number;
  category: string;
};

export default function CourseFilter({ courses }: { courses: CourseRow[] }) {
  const [query, setQuery] = useState("");

  const filtered = courses.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Zoek op naam..."
        className="border rounded px-2 py-1 w-full mb-4"
      />

      {filtered.length === 0 ? (
        <p className="text-sm text-zinc-600">Geen cursussen gevonden.</p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((c) => (
            <li key={c.id} className="border rounded p-3">
              <Link href={`/courses/${c.id}`} className="font-medium underline">
                {c.name}
              </Link>
              <p className="text-sm text-zinc-700">{c.description}</p>
              <p className="text-xs text-zinc-500 mt-1">
                Docent: {c.docentName} · {c.enrollmentCount} ingeschreven
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
