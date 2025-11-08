"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { LucideKanban, LucideLogOut } from "lucide-react";
import { homePath, ticketsPath, signInPath, signUpPath } from "@/paths";
import { ThemeSwitcher } from "./theme/theme-switcher";
import { SubmitButton } from "./form/submit-button";
import { signOut } from "@/features/auth/actions/sign-out";
// import { useState, useEffect } from "react";
// import { User } from "better-auth";
// import { getAuth } from "@/features/auth/actions/get-auth";
// import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const Header = () => {
  const { data: session, isPending } = authClient.useSession();

  // const [user, setUser] = useState<User | null>(null);
  // const [fetched, setFetched] = useState(false);
  // const pathName = usePathname();

  // useEffect(() => {
  //   const fetchUser = async () => {
  //     const res = await getAuth();
  //     setUser(res?.user ?? null);
  //     setFetched(true);
  //   };

  //   setFetched(false);
  //   fetchUser();
  // }, [pathName]);

  if (isPending) {
    return null;
  }

  const navItems = session?.user ? (
    <>
      <Button asChild variant="ghost">
        <Link href={ticketsPath()}>Tickets</Link>
      </Button>
      <form action={signOut}>
        <SubmitButton icon={<LucideLogOut />} />
      </form>
    </>
  ) : (
    <>
      <Button asChild variant="ghost">
        <Link href={signInPath()}>Sign In</Link>
      </Button>
      <Button asChild variant="ghost">
        <Link href={signUpPath()}>Sign Up</Link>
      </Button>
    </>
  );

  return (
    <nav className="animate-header-from-top support-backdrop-blur:bg-background/60 fixed left-0 right-0 top-0 z-20 border-b bg-background/95 backdrop-blur w-full flex py-2.5 px-5 justify-between">
      <div className="flex align-items gap-x-2">
        <Button asChild variant="ghost">
          <Link href={homePath()}>
            <LucideKanban />
            <h1 className="font-bold text-lg">Ticket Bounty</h1>
          </Link>
        </Button>
      </div>

      <div className="flex align-items gap-x-2">
        <ThemeSwitcher />
        {navItems}
      </div>
    </nav>
  );
};

export { Header };
