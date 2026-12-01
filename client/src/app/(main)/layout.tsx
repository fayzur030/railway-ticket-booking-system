import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

/**
 * (main) layout — public website pages.
 * Route group: the folder name does NOT appear in the URL.
 * Home page `/`, trains `/trains`, login `/login`, etc. keep their normal URLs.
 *
 * Shows: Navbar + page content + Footer.
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
