import { CardCompact } from "@/components/card-compact";
import SignUpForm from "@/features/auth/components/sign-up-form";
import { signInPath } from "@/paths";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="flex flex-col flex-1 justify-center items-center">
      <CardCompact
        title="Sign Up"
        description="Create a new account."
        content={<SignUpForm redirectTo="/" />}
        className="w-full max-w-md animate-fade-in-from-top"
        footer={
          <Link href={signInPath()} className="text-sm text-muted-foreground">
            Already have an account? <span className="underline">Sign In</span>
          </Link>
        }
      />
    </div>
  );
};