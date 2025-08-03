import Link from "next/link";
import { Handshake, UserPlus, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b">
      <Link className="flex items-center justify-center" href="/">
        <Handshake className="h-6 w-6 text-primary" />
        <span className="sr-only">Registration Gateway</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Button variant="ghost" asChild>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 flex items-center gap-2"
            href="/register"
          >
            <UserPlus className="h-4 w-4" />
            Register
          </Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 flex items-center gap-2"
            href="/admin"
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </Link>
        </Button>
      </nav>
    </header>
  );
}
