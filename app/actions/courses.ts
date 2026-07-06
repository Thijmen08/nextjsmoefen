"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/src/lib/prisma";
import { requireRole } from "@/app/lib/dal";

export async function createCourse(formData: FormData) {
  const session = await requireRole("DOCENT", "ADMIN");

  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();

  if (!name || !description) {
    return;
  }

  const course = await prisma.course.create({
    data: {
      name,
      description,
      docentId: session.userId,
    },
  });

  revalidatePath("/courses");
  redirect(`/courses/${course.id}`);
}

export async function addAnnouncement(courseId: string, formData: FormData) {
  const session = await requireRole("DOCENT", "ADMIN");

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { docentId: true },
  });

  if (!course) return;
  if (session.role === "DOCENT" && course.docentId !== session.userId) {
    return;
  }

  const title = (formData.get("title") as string)?.trim();
  const body = (formData.get("body") as string)?.trim();

  if (!title || !body) {
    return;
  }

  await prisma.announcement.create({
    data: { title, body, courseId },
  });

  revalidatePath(`/courses/${courseId}`);
}

export async function addLesson(courseId: string, formData: FormData) {
  const session = await requireRole("DOCENT", "ADMIN");

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { docentId: true },
  });

  if (!course) return;
  if (session.role === "DOCENT" && course.docentId !== session.userId) {
    return;
  }

  const title = (formData.get("title") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();

  if (!title || !content) {
    return;
  }

  await prisma.lesson.create({
    data: { title, content, courseId },
  });

  revalidatePath(`/courses/${courseId}`);
}