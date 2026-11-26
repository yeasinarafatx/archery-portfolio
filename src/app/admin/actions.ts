"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import {
  ADMIN_COOKIE,
  checkPassword,
  createSessionToken,
  isAdmin,
  sessionCookieOptions,
} from "@/lib/admin-auth";
import { writeContent } from "@/lib/storage";
import type { SiteContent } from "@/lib/content";

export async function login(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    // Small delay slows down password guessing.
    await new Promise((r) => setTimeout(r, 700));
    return { error: "Wrong password." };
  }
  (await cookies()).set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

export async function saveContent(content: SiteContent): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdmin())) return { ok: false, error: "Not signed in." };
  // Basic shape check; fields are plain strings/numbers rendered as text by React.
  if (!content || typeof content !== "object" || !Array.isArray(content.shootingVideos)) {
    return { ok: false, error: "Invalid content." };
  }
  try {
    await writeContent(content);
  } catch {
    return {
      ok: false,
      error: "Could not save. The storage adapter is read-only on this host.",
    };
  }
  updateTag("content");
  return { ok: true };
}
