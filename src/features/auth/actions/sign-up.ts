"use server";

import {
  ActionState,
  fromErrorToActionState,
} from "@/components/form/utils/to-action-state";

import { auth } from "@/lib/auth";
import { signUpSchema } from "../schemas/sign-up.schema";
import { setCookieByKey } from "@/actions/cookies";
import { redirect } from "next/navigation";
import { ticketsPath } from "@/paths";

export const signUp = async (_actionState: ActionState, formData: FormData) => {
  try {
    const { name, email, password } = signUpSchema.parse(
      Object.fromEntries(formData)
    );

    await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    });
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  await setCookieByKey("toast", "Sign-up successful!");
  redirect(ticketsPath());
};
