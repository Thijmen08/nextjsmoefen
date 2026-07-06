"use server";

import { hash, compare } from "bcrypt";
import { redirect } from "next/navigation";
import { prisma } from "@/src/lib/prisma";
import { createSession, deleteSession } from "@/app/lib/session";

export type FormState =
  | {
      error?: string;
    }
  | undefined;

export async function signup(state: FormState, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  if (!email || !password || !name) {
    return { error: "Vul alle velden in" };
  }

  const userExists = await prisma.user.findUnique({
    where: { email },
  });

  if (userExists) {
    return { error: "Email is al in gebruik" };
  }

  const hashedPassword = await hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });

  await createSession(user.id, user.role);
  redirect("/");
}

export async function login(state: FormState, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Vul alle velden in" };
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { error: "Email of wachtwoord is onjuist" };
  }

  const passwordMatch = await compare(password, user.password);

  if (!passwordMatch) {
    return { error: "Email of wachtwoord is onjuist" };
  }

  await createSession(user.id, user.role);
  redirect("/");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
