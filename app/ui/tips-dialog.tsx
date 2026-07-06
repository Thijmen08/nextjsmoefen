"use client";

import { useRef, useState } from "react";

type Tip = {
  title: string;
  body: string;
  code?: string;
  href?: string;
};

type TipGroup = {
  label: string;
  icon: string;
  tips: Tip[];
};

const TIP_GROUPS: TipGroup[] = [
  {
    label: "Schema & database",
    icon: "🗄️",
    tips: [
      {
        title: "Na een schemawijziging",
        body: "Draai eerst `npm run db:generate` om de Prisma-client (en dus je TypeScript-types) bij te werken, en daarna `npm run db:push` om het schema naar de database te sturen. Zonder generate blijven je nieuwe velden een TS-error geven.",
      },
      {
        title: "Vergeet je seed niet",
        body: "Als je een nieuw model toevoegt, breid dan ook je `prisma/seed.ts` uit. Draai daarna `npm run db:seed`. Let op de volgorde bij `deleteMany`: eerst de kinderen verwijderen, dan de ouders.",
      },
      {
        title: "Foreign key hoort bij de 'many'-kant",
        body: "Bij een 1:N relatie staat de `userId` op het 'many'-model (bv. `Post`), niet op het 'one'-model (bv. `User`).",
        code: "model Post {\n  userId Int\n  user   User @relation(fields: [userId], references: [id])\n}",
      },
      {
        title: "Impliciet vs expliciet M:N",
        body: "Als je géén extra velden nodig hebt op de relatie → impliciet (Prisma maakt zelf een koppeltabel). Wil je een cijfer of datum opslaan op de relatie → expliciet model met `@@unique`.",
      },
    ],
  },
  {
    label: "Server vs client",
    icon: "⚙️",
    tips: [
      {
        title: "Server component = standaard",
        body: "Zonder `'use client'` is je component een server component. Die mag `async` zijn en direct de database aanroepen. Gebruik dit voor data ophalen.",
      },
      {
        title: "Client component = voor interactie",
        body: "`'use client'` bovenaan het bestand. Pas nodig als je `useState`, `useEffect`, `onClick`, `onChange` of een browser-API gebruikt.",
      },
      {
        title: "Client mag server action aanroepen",
        body: "Een client component kan prima een server action importeren en uitvoeren via `<form action={...}>` of een functie-aanroep. De action draait altijd op de server.",
      },
      {
        title: "Geen database in een client component",
        body: "Probeer nooit Prisma direct vanuit een `'use client'` component. Haal data op in een server component en geef het door als prop, óf gebruik een server action.",
      },
    ],
  },
  {
    label: "Server actions & cache",
    icon: "🔄",
    tips: [
      {
        title: "`'use server'` bovenaan",
        body: "Een server action begint met `'use server'`. Zet alle acties samen in `app/actions/…`. Alle server actions zijn automatisch `async`.",
      },
      {
        title: "revalidatePath na mutaties",
        body: "Na elke create/update/delete moet je `revalidatePath('/pad')` aanroepen, anders blijft de pagina oude data tonen. Roep het voor álle paden aan die deze data tonen.",
        code: "await prisma.post.create({ data: {...} })\nrevalidatePath('/posts')",
      },
      {
        title: "FormData uitlezen",
        body: "`formData.get('email')` geeft `FormDataEntryValue | null`. Caste naar string met `as string` of doe `?.toString()`. Valideer altijd dat het niet leeg is.",
      },
    ],
  },
  {
    label: "Auth & RBAC",
    icon: "🔒",
    tips: [
      {
        title: "Vertrouw nooit het formulier",
        body: "Stuur nooit een `userId` mee in een form om iemands eigen data aan te passen. Haal de gebruiker op via de sessie (`verifySession()` of `requireRole()`).",
      },
      {
        title: "RBAC: check rol én eigenaarschap",
        body: "Een docent mag niet zomaar elke cursus aanpassen, alleen zijn eigen. Controleer dus zowel `session.role === 'DOCENT'` als `course.docentId === session.userId`.",
      },
      {
        title: "Wachtwoorden altijd hashen",
        body: "Gebruik `await bcrypt.hash(plain, 10)` bij opslaan en `await bcrypt.compare(plain, hash)` bij inloggen. Sla nooit een wachtwoord in platte tekst op.",
      },
      {
        title: "Session cookies zijn HTTP-only",
        body: "De JWT-cookie kan niet door client-side JS gelezen worden. Dat is goed. Lees de sessie altijd server-side via de bestaande helpers.",
      },
    ],
  },
  {
    label: "Documentatie",
    icon: "📚",
    tips: [
      {
        title: "Next.js — App Router",
        body: "Officiële docs. Server/client components, routing, layouts, loading states.",
        href: "https://nextjs.org/docs/app",
      },
      {
        title: "Next.js — Server Actions",
        body: "Alles over `'use server'`, formulieren en mutaties.",
        href: "https://nextjs.org/docs/app/api-reference/directives/use-server",
      },
      {
        title: "Next.js — revalidatePath",
        body: "API-referentie voor het invalideren van cache na een mutatie.",
        href: "https://nextjs.org/docs/app/api-reference/functions/revalidatePath",
      },
      {
        title: "Prisma — Schema reference",
        body: "Alle modifiers, attributen, types en relatie-configuraties.",
        href: "https://www.prisma.io/docs/orm/reference/prisma-schema-reference",
      },
      {
        title: "Prisma — Relaties (1:N en M:N)",
        body: "Voorbeelden van impliciete en expliciete relaties.",
        href: "https://www.prisma.io/docs/orm/prisma-schema/data-model/relations",
      },
      {
        title: "Prisma Client — Queries (CRUD)",
        body: "findMany, create, update, delete, include, where — de basis.",
        href: "https://www.prisma.io/docs/orm/prisma-client/queries/crud",
      },
      {
        title: "Tailwind CSS — Docs",
        body: "Zoek snel een utility class voor spacing, kleur, flex, grid.",
        href: "https://tailwindcss.com/docs",
      },
      {
        title: "bcryptjs — GitHub",
        body: "Voorbeelden voor `hash`, `compare`, salt rounds.",
        href: "https://github.com/dcodeIO/bcrypt.js",
      },
      {
        title: "MDN — async / await",
        body: "De taal-basis: hoe Promises, async functions en await werken.",
        href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
      },
      {
        title: "React — useState",
        body: "Referentie voor state in client components.",
        href: "https://react.dev/reference/react/useState",
      },
    ],
  },
  {
    label: "Werkwijze",
    icon: "💡",
    tips: [
      {
        title: "Kopieer patronen uit de bestaande code",
        body: "Kijk eerst hoe `Course`, `Enrollment` en `Announcement` gebouwd zijn. Je nieuwe feature volgt waarschijnlijk hetzelfde patroon: model → action → server component → (optioneel) client form.",
      },
      {
        title: "Test met verschillende rollen",
        body: "Log in als student én als docent om te controleren of je RBAC klopt. De seed heeft `admin@school.nl`, `docent1@school.nl`, en studenten — wachtwoorden staan in `prisma/seed.ts`.",
      },
      {
        title: "Klein beginnen",
        body: "Maak eerst je model + migratie + seed. Dan pas de pagina met data. Dan pas het formulier + server action. Niet alles tegelijk.",
      },
      {
        title: "`async` overal waar je `await` doet",
        body: "Vergeet niet dat een functie `async` moet zijn om `await` te mogen gebruiken. Server components en server actions mogen direct `async` zijn.",
      },
    ],
  },
];

export default function TipsDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const [query, setQuery] = useState("");

  const group = TIP_GROUPS[activeGroup];
  const isDocs = group.label === "Documentatie";
  const q = query.trim().toLowerCase();
  const filteredTips =
    isDocs && q
      ? group.tips.filter((t) => {
          const host = t.href
            ? (() => {
                try {
                  return new URL(t.href).host.toLowerCase();
                } catch {
                  return "";
                }
              })()
            : "";
          return (
            t.title.toLowerCase().includes(q) ||
            t.body.toLowerCase().includes(q) ||
            host.includes(q)
          );
        })
      : group.tips;

  function selectGroup(i: number) {
    setActiveGroup(i);
    setQuery("");
  }

  function openDialog() {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="toets-picker-pill fixed top-4 left-4 z-40 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm shadow-lg hover:shadow-xl hover:border-zinc-300 hover:-translate-y-0.5 transition duration-200 flex items-center gap-2"
        aria-label="Tips voor de toets"
      >
        <span className="inline-flex items-center justify-center size-6 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold">
          ?
        </span>
        <span className="font-medium">Tips en Docs</span>
      </button>

      <dialog
        ref={dialogRef}
        className="toets-picker-dialog m-auto rounded-2xl shadow-2xl p-0 w-[min(900px,94vw)] max-h-[90vh] open:flex open:flex-col border border-zinc-200 bg-white"
      >
        <header className="px-6 pt-6 pb-4 border-b border-zinc-200 flex items-start justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-xl font-semibold">Tips &amp; hulp</h2>
            <p className="text-sm text-zinc-600 mt-1">
              Kort geheugensteuntje voor veelgemaakte fouten. Je hoeft dit niet
              uit je hoofd te kennen — open het als je vastzit.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            className="text-zinc-400 hover:text-zinc-700 text-2xl leading-none"
            aria-label="Sluiten"
          >
            ×
          </button>
        </header>

        <div className="flex-1 overflow-hidden flex min-h-0">
          <nav className="w-52 shrink-0 border-r border-zinc-200 bg-zinc-50 py-3 overflow-y-auto">
            <ul className="space-y-0.5 px-2">
              {TIP_GROUPS.map((group, i) => (
                <li key={group.label}>
                  <button
                    type="button"
                    onClick={() => selectGroup(i)}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition flex items-center gap-2 ${
                      activeGroup === i
                        ? "bg-white text-zinc-900 shadow-sm font-medium"
                        : "text-zinc-600 hover:bg-white/60"
                    }`}
                  >
                    <span aria-hidden>{group.icon}</span>
                    <span>{group.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex-1 overflow-y-auto flex flex-col">
            {isDocs && (
              <div className="sticky top-0 z-10 bg-white/90 backdrop-blur px-6 pt-5 pb-3 border-b border-zinc-200">
                <label className="relative block">
                  <span className="sr-only">Zoeken in documentatie</span>
                  <span
                    aria-hidden
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm"
                  >
                    ⌕
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Zoek: Prisma, tailwind, revalidate…"
                    className="w-full pl-9 pr-9 py-2 text-sm rounded-lg border border-zinc-200 bg-zinc-50 focus:bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none transition"
                    autoFocus
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 text-sm px-1"
                      aria-label="Zoekveld wissen"
                    >
                      ×
                    </button>
                  )}
                </label>
                {q && (
                  <p className="text-xs text-zinc-500 mt-2">
                    {filteredTips.length} van {group.tips.length} resultaten
                  </p>
                )}
              </div>
            )}
            <div className="flex-1 p-6 space-y-5">
              {filteredTips.length === 0 ? (
                <p className="text-sm text-zinc-500 text-center py-8">
                  Geen resultaten voor &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filteredTips.map((tip, i) => <TipCard key={i} tip={tip} />)
              )}
            </div>
          </div>
        </div>

        <footer className="px-6 py-3 border-t border-zinc-200 bg-zinc-50 rounded-b-2xl flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={closeDialog}
            className="text-sm px-4 py-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800"
          >
            Sluiten
          </button>
        </footer>
      </dialog>
    </>
  );
}

function TipCard({ tip }: { tip: Tip }) {
  if (tip.href) {
    let host = "";
    try {
      host = new URL(tip.href).host.replace(/^www\./, "");
    } catch {
      host = tip.href;
    }
    return (
      <a
        href={tip.href}
        target="_blank"
        rel="noreferrer"
        className="group block rounded-xl border border-zinc-200 bg-white p-4 hover:border-sky-300 hover:bg-sky-50/40 hover:shadow-sm transition"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-sm">{tip.title}</h3>
          <span
            aria-hidden
            className="text-zinc-400 group-hover:text-sky-600 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition text-sm"
          >
            ↗
          </span>
        </div>
        <p className="text-sm text-zinc-700 mt-1.5 leading-relaxed">
          {renderInline(tip.body)}
        </p>
        <p className="mt-2 text-xs text-zinc-500 font-mono truncate">{host}</p>
      </a>
    );
  }

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4">
      <h3 className="font-semibold text-sm">{tip.title}</h3>
      <p className="text-sm text-zinc-700 mt-1.5 leading-relaxed">
        {renderInline(tip.body)}
      </p>
      {tip.code && (
        <pre className="mt-3 bg-zinc-900 text-zinc-100 text-xs rounded-lg p-3 overflow-x-auto font-mono leading-relaxed">
          {tip.code}
        </pre>
      )}
    </article>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="font-mono text-[12px] bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
