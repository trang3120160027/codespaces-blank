"use server";

import {
  ActionState,
  fromErrorToActionState,
} from "@/components/form/utils/to-action-state";

import { auth } from "@/lib/auth";
import { signInSchema } from "../schemas/sign-in.schema";
import { redirect } from "next/navigation";
import { ticketsPath } from "@/paths";
import { setCookieByKey } from "@/actions/cookies";

export const signIn = async (_actionState: ActionState, formData: FormData) => {
  try {
    const { email, password } = signInSchema.parse(
      Object.fromEntries(formData)
    );

    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    });
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  await setCookieByKey("toast", "Sign-in successful!");
  redirect(ticketsPath());
};
