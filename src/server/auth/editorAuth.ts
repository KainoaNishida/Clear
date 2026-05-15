import { createHash } from "crypto";

import { cookies } from "next/headers";

export const editorSessionCookieName = "clear_editor_session";

export async function isEditorAuthenticated() {
  if (!process.env.EDITOR_PASSWORD) {
    return process.env.NODE_ENV !== "production";
  }

  const cookieStore = await cookies();
  const session = cookieStore.get(editorSessionCookieName)?.value;

  return session === getExpectedSessionToken();
}

export async function createEditorSession() {
  const cookieStore = await cookies();

  cookieStore.set(editorSessionCookieName, getExpectedSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
}

export async function clearEditorSession() {
  const cookieStore = await cookies();
  cookieStore.delete(editorSessionCookieName);
}

export function verifyEditorPassword(password: string) {
  const configuredPassword = process.env.EDITOR_PASSWORD;

  if (!configuredPassword) {
    return process.env.NODE_ENV !== "production";
  }

  return password === configuredPassword;
}

function getExpectedSessionToken() {
  const password = process.env.EDITOR_PASSWORD ?? "development-editor";
  const secret = process.env.EDITOR_SESSION_SECRET ?? "clear-local-editor";

  return createHash("sha256")
    .update(`${password}:${secret}`)
    .digest("hex");
}
