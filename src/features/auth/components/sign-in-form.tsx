"use client";

import { useState, useActionState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LucideLoaderCircle } from "lucide-react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { toast } from "sonner";

import { signIn } from "../actions/sign-in";
import { authClient } from "@/lib/auth-client";

// shadcn/ui
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { signInSchema } from "../schemas/sign-in.schema";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { useActionFeedback } from "@/components/form/hooks/use-action-feedback";

interface SignInFormProps {
  redirectTo?: string;
  className?: string;
}

export default function SignInForm({
  redirectTo = "/",
  className,
}: SignInFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { email: "", password: "" },
    shouldUnregister: false,
  });

  const { control, formState } = form;

  const [actionState, action] = useActionState(signIn, EMPTY_ACTION_STATE);

  useActionFeedback(actionState, {
    onSuccess: ({ actionState }) => {
      if (actionState.message) {
        toast.success(actionState.message);
      }
    },
    onError: ({ actionState }) => {
      if (actionState.message) {
        toast.error(actionState.message);
      }
    },
  });

  const socialProviders = [
    {
      provider: "github" as const,
      icon: FaGithub,
      label: "Continue with GitHub",
    },
    {
      provider: "google" as const,
      icon: FaGoogle,
      label: "Continue with Google",
    },
  ];

  const handleSocialSignIn = async (provider: "github" | "google") => {
    try {
      setLoadingProvider(provider);
      await authClient.signIn.social({
        provider,
        callbackURL: redirectTo,
      });
    } catch (error) {
      setLoadingProvider(null);
      toast.error("Failed to sign in. Please try again.");
    }
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      <div className="space-y-3 mb-4">
        {socialProviders.map(({ provider, icon: Icon, label }) => {
          const isLoading = loadingProvider === provider;
          return (
            <Button
              key={provider}
              type="button"
              variant="outline"
              className="w-full cursor-pointer"
              onClick={() => handleSocialSignIn(provider)}
              disabled={loadingProvider !== null}
            >
              {isLoading ? (
                <LucideLoaderCircle className="animate-spin" />
              ) : (
                <Icon />
              )}
              {label}
            </Button>
          );
        })}
      </div>

      <Separator className="my-4" />

      <Form {...form}>
        <form action={action} className="space-y-5">
          {/* Email */}
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Your password"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute inset-y-0 right-0 grid w-10 place-items-center"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 opacity-70" />
                      ) : (
                        <Eye className="h-4 w-4 opacity-70" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit */}
          <SubmitButton label="Sign in" disabled={!formState.isValid} />
        </form>
      </Form>
    </div>
  );
}
