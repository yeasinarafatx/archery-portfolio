import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { readContent } from "@/lib/storage";
import { AdminEditor } from "./AdminEditor";

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-10 text-muted">Loading…</p>}>
      <Gate />
    </Suspense>
  );
}

/** Reads the session cookie at request time; sends visitors without one to the login page. */
async function Gate() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await readContent();
  return <AdminEditor initial={content} />;
}
