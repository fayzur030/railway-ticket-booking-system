/** Dashboard route group layout — full-screen app shell, no public Navbar/Footer. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}
