import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt } from "@/app/lib/session";
import { prisma } from "@/src/lib/prisma";
import { Role } from "@/src/generated/prisma/enums";

export const verifySession = cache(async () => {
  const cookie = (await cookies()).get("session")?.value;
  const session = await decrypt(cookie);

  if (!session?.userId) {
    redirect("/login");
  }

  return {
    userId: session.userId as string,
    role: session.role as Role,
  };
});

export async function requireRole(...allowed: Role[]) {
  const session = await verifySession();
  if (!allowed.includes(session.role)) {
    redirect("/");
  }
  return session;
}

export const getUser = cache(async () => {
  const session = await verifySession();
  try {
    return await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, name: true, email: true, role: true },
    });
  } catch {
    console.log("Gebruiker ophalen mislukt");
    return null;
  }
});
