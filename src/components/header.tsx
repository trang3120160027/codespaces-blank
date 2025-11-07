import Link from "next/link";
import { Button } from "./ui/button";
import { LucideKanban } from "lucide-react";
import { homePath, ticketsPath, signInPath, signUpPath } from "@/paths";
import { ThemeSwitcher } from "./theme/theme-switcher";

const Header = () => {
  const navItems = (
    <>
      <Button asChild variant="outline">
        <Link href={ticketsPath()}>Tickets</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href={signInPath()}>Sign In</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href={signUpPath()}>Sign Up</Link>
      </Button>
    </>
  );

  return (
    <nav className="support-backdrop-blur:bg-background/60 fixed left-0 right-0 top-0 z-20 border-b bg-background/95 backdrop-blur w-full flex py-2.5 px-5 justify-between">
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
