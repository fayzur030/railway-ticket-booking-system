"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { LayoutDashboard, LogOut, Menu } from "lucide-react";
import logo from "@/assets/Railway Ticket Booking Logo.png";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ThemeToggle from "./theme-toggle";

export type NavLink = {
  name: string;
  href: string;
};

/**
 * MobileNav — hamburger button that opens a Sheet from the right
 * with all navigation links, the theme toggle, and the Login button.
 * The Sheet closes automatically after clicking any link.
 */
function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await signOut();
    setOpen(false);
    toast.success("You have been signed out.");
    router.push("/");
    router.refresh();
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </Button>
        }
      />
      <SheetContent side="right" className="bg-[#101C2C] text-white">
        <SheetHeader>
          <SheetTitle className="flex items-center text-white">
            <Image src={logo} alt="" className="h-12 w-auto [clip-path:inset(18%_5%_29%_5%)]" />
            <span className="sr-only">Railway Ticket Booking</span>
          </SheetTitle>
          <SheetDescription className="text-white/60">
            Menu
          </SheetDescription>
        </SheetHeader>

        {/* Navigation links — close the Sheet after clicking */}
        <nav className="flex flex-col gap-1 px-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-[#D6B477]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Theme toggle + account actions */}
        <div className="mt-auto border-t border-white/10 px-4 pt-4">
          <div className="flex items-center justify-between gap-3">
            <ThemeToggle />
            {!user && (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#D6B477]/60 px-4 py-2 text-sm font-medium text-[#D6B477] transition-colors hover:bg-[#D6B477]/15"
              >
                Login
              </Link>
            )}
          </div>
          {user && (
            <div className="mt-3 flex flex-col gap-1">
              <p className="px-3 text-xs text-white/60">Signed in as {user.name ?? user.email}</p>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <LayoutDashboard className="size-4" /> Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <LogOut className="size-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
