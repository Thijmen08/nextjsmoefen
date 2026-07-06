"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/src/lib/prisma";
import { requireRole } from "@/app/lib/dal";
import { Role } from "@/src/generated/prisma/enums";

export async function updateUserRole(formData: FormData) {
  await requireRole("ADMIN");

  const userId = formData.get("userId") as string;
  const role = formData.get("role") as Role;

  if (!userId || !role) return;
  if (!Object.values(Role).includes(role)) return;

  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath("/admin/users");
}
