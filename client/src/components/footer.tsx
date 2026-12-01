import Link from "next/link";

/**
 * Footer — shown on all public website pages via the (main) route group.
 */
const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Railway Ticket Booking System
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/trains"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Search Trains
          </Link>
          <Link
            href="/login"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Login
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
