"use server";

import { redirect } from "next/navigation";
import { checkPassword, destroySession, startSession } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const password = formData.get("password");
  const from = (formData.get("from") as string) || "/admin";

  if (typeof password !== "string" || !checkPassword(password)) {
    redirect(`/admin/login?error=1${from ? `&from=${encodeURIComponent(from)}` : ""}`);
  }

  await startSession();
  redirect(from || "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
