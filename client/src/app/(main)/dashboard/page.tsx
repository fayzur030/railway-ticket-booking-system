"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

/** Simple dashboard landing so the Navbar account menu has a destination. */
const Dashboard = () => {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <p className="text-sm font-semibold tracking-wide text-[#A9813F]">Your Dashboard</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
        Welcome back{user?.name ? `, ${user.name}` : ""}.
      </h1>
      <p className="mt-3 text-muted-foreground">
        You are signed in{user?.email ? ` as ${user.email}` : ""}. Your ticket booking dashboard is on its way.
      </p>
      <Link
        href="/trains"
        className="mt-6 inline-flex rounded-full bg-[#D6B477] px-6 py-3 text-sm font-semibold text-[#101C2C] transition-colors hover:bg-[#E6C68F]"
      >
        Search Trains
      </Link>
    </section>
  );
};

export default Dashboard;
