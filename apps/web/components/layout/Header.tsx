import Link from "next/link";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-background">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded"
        >
          Portfolio
        </Link>
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8 text-sm">
          <Link
            href="/work"
            className="text-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded py-1"
          >
            Work
          </Link>
          <Link
            href="/resume"
            className="text-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded py-1"
          >
            Resume
          </Link>
          <Link
            href="#contact"
            className="text-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded py-1"
          >
            Contact
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
