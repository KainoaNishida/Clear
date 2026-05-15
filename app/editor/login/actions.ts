"use server";

import { redirect } from "next/navigation";

import {
  createEditorSession,
  verifyEditorPassword
} from "@/src/server/auth/editorAuth";

export async function loginEditorAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");

  if (!verifyEditorPassword(password)) {
    redirect("/editor/login?error=1");
  }

  await createEditorSession();
  redirect("/editor");
}
