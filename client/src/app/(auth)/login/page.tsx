"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff, LoaderCircle, Mail, LockKeyhole } from "lucide-react";
import logo from "@/assets/Railway Ticket Booking Logo.png";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Login page — URL: /login (no Navbar / Footer). */
const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await signIn.email({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (authError) {
        toast.error("Invalid email or password.");
        setError("Invalid email or password. Please try again.");
        return;
      }

      toast.success("Welcome back! You are now signed in.");
      // Return to the train/booking flow the user came from.
      const redirect = new URLSearchParams(window.location.search).get("redirect");
      router.push(redirect && redirect.startsWith("/") ? redirect : "/");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full">
      <Link
        href="/"
        className="absolute top-3 left-3 z-20 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <ArrowLeft className="size-4" /> Back to Home
      </Link>
      <div aria-hidden className="fixed inset-0 z-0 bg-gradient-to-b from-[#101C2C] via-[#172A40] to-[#101C2C]" />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(214,180,119,0.12),transparent_60%)]" />

      <div className="relative z-10 w-full overflow-hidden rounded-2xl border border-[#D6B477]/30 bg-card shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
        <div className="flex justify-center bg-[#101C2C] px-6 py-5">
          <Image src={logo} alt="Railway Ticket Booking" priority className="h-14 w-auto [clip-path:inset(18%_5%_29%_5%)]" />
        </div>

        <div className="px-6 py-8 sm:px-9 sm:py-9">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">Welcome Back</h1>
            <p className="mt-2 text-sm text-muted-foreground">Sign in to continue your journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 rounded-xl pl-10 focus-visible:border-[#D6B477] focus-visible:ring-[#D6B477]/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-11 rounded-xl pr-11 pl-10 focus-visible:border-[#D6B477] focus-visible:ring-[#D6B477]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-[#D6B477]"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="size-4 accent-[#D6B477]"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => toast.info("Password recovery is not available yet.")}
                className="text-sm font-medium text-[#D6B477] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

            <Button type="submit" disabled={loading} className="h-11 w-full rounded-full bg-[#D6B477] font-semibold text-[#101C2C] hover:bg-[#E6C68F]">
              {loading ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" /> Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">OR</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* UI only — Google sign-in is not implemented. */}
          <Button type="button" variant="outline" className="h-11 w-full rounded-full gap-3">
            <svg aria-hidden viewBox="0 0 24 24" className="size-4">
              <path fill="#4285F4" d="M23.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.5Z" />
              <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.1-4 1.1-3.1 0-5.7-2.1-6.7-4.9H1.3v3.1A12 12 0 0 0 12 24Z" />
              <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z" />
              <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A11.6 11.6 0 0 0 12 0 12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-[#D6B477] hover:underline">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
