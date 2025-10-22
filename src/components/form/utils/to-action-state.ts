import { ZodError } from "zod";

export type ActionState = {
  message: string;
  payload?: FormData;
  fieldErrors: Record<string, string[]> | undefined;
};

export const fromErrorToActionState = (
  error: unknown,
  formData: FormData
): ActionState => {
  if (error instanceof ZodError) {
    return {
      message: error.issues.map((issue) => issue.message).join(", "),
      payload: formData,
      fieldErrors: error.flatten().fieldErrors,
    };
  } else if (error instanceof Error) {
    return { message: error.message, payload: formData, fieldErrors: {} };
  } else {
    return {
      message: "An unexpected error occurred.",
      payload: formData,
      fieldErrors: {},
    };
  }
};
