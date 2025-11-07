"use server";

import { auth } from "@/lib/auth";
import { signInPath } from "@/paths";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signOut() {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });
  } catch (error) {
    console.error("Error signing out:", error);
  }

  redirect(signInPath());
}
