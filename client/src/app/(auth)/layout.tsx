/**
 * (auth) layout — authentication pages only (Login / Register).
 * Route group: the folder name does NOT appear in the URL.
 *
 * Shows ONLY the page content — no Navbar, no Footer.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
