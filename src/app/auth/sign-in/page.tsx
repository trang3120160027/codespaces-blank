import SignInForm from "@/features/auth/components/sign-in-form";
import Link from "next/link";
import { signUpPath } from "@/paths";
import { CardCompact } from "@/components/card-compact";

export default function SignInPage() {
  return (
    <div className="flex flex-col flex-1 justify-center items-center">
      <CardCompact
        title="Sign In"
        description="Welcome back! Please enter your credentials."
        content={<SignInForm redirectTo="/" />}
        className="w-full max-w-md animate-fade-in-from-top"
        footer={
          <Link href={signUpPath()} className="text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <span className="underline">Sign Up</span>
          </Link>
        }
      />
    </div>
  );
}
