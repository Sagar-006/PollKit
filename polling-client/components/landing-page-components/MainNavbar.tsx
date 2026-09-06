import Link from "next/link";
import { Button } from "../ui/button";
import ThemeToggle from "../theme-toggle";

export default function MainNavbar ()  {
  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">Opinio</span>
          <div className="flex items-center gap-3">
            <ThemeToggle /> 
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign up</Button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}


