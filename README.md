[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/JUF_D3tk)
# Eindtoets — Next.js & Prisma

Welkom bij je praktijktoets. Je hebt **2 uur** de tijd om de opdracht te voltooien.

## Wat moet je doen?

De toets zelf staat in **`toets.docx`** — open dit bestand om de user stories en het cijferlijntje te zien. Je kiest **één grote** (A t/m E) en **één kleine** (F t/m J) user story en implementeert beide in deze applicatie.

Terwijl je werkt heb je in de app twee knoppen beschikbaar:

- **Linksboven "Tips en Docs"** — korte herinneringen voor veelgemaakte fouten (schema, server/client, auth, revalidate) plus een zoekbaar overzicht van de officiële documentatie van Next.js, Prisma, Tailwind enzovoort.
- **Rechtsonder "Kies je stories"** — hier noteer je welke grote en kleine story je hebt gekozen. Je selectie blijft bewaard zodat je gefocust kunt blijven.

## Aan de slag

1. Clone dit project via **GitHub Desktop**.
2. Installeer de dependencies:
   ```bash
   npm install
   ```
3. Zet de database op:
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. Start de dev-server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000), log in met één van de seed-accounts (te vinden in `prisma/seed.ts`) en begin met je eerste user story.

Veel succes!
