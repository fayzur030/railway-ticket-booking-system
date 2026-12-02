"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle, Mail, LockKeyhole } from "lucide-react";
import logo from "@/assets/Railway Ticket Booking Logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Backend login endpoint (see docs/planning/06-api-architecture.md).
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

/**
 * Login page — URL: /login
 * Rendered inside the (auth) layout (no Navbar / Footer).
 */
const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    // Basic validation before calling the API.
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email.trim(), password, rememberMe }),
      });

      if (response.status === 404) {
        setError("Sign-in is not available yet. Please try again later.");
        return;
      }

      const data: { error?: { message?: string } } | null = await response.json().catch(() => null);

      if (!response.ok) {
        setError(data?.error?.message ?? "Unable to sign in. Please check your details.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full">
      {/* Navy background — keeps the (auth) layout and Register page untouched */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 bg-gradient-to-b from-[#101C2C] via-[#172A40] to-[#101C2C]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(214,180,119,0.12),transparent_60%)]"
      />

      <div className="relative z-10 w-full overflow-hidden rounded-2xl border border-[#D6B477]/30 bg-card shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
        {/* Logo band */}
        <div className="flex justify-center bg-[#101C2C] px-6 py-5">
          <Image
            src={logo}
            alt="Railway Ticket Booking"
            priority
            className="h-14 w-auto [clip-path:inset(18%_5%_29%_5%)]"
          />
        </div>

        <div className="px-6 py-8 sm:px-9 sm:py-9">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to continue your journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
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
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="h-11 rounded-xl pl-10 focus-visible:border-[#D6B477] focus-visible:ring-[#D6B477]/30"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-xs text-destructive">{fieldErrors.email}</p>
              )}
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
                  aria-invalid={Boolean(fieldErrors.password)}
                  className="h-11 rounded-xl pr-11 pl-10 focus-visible:border-[#D6B477] focus-visible:ring-[#D6B477]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-[#D6B477] focus-visible:outline-2 focus-visible:outline-[#D6B477]"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-destructive">{fieldErrors.password}</p>
              )}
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
              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  setNotice("Password recovery is not available yet.");
                }}
                className="text-sm font-medium text-[#D6B477] hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="rounded-lg bg-[#D6B477]/10 px-3 py-2 text-sm text-[#A9813F]">
                {notice}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full rounded-full bg-[#D6B477] font-semibold text-[#101C2C] hover:bg-[#E6C68F] focus-visible:ring-[#D6B477]/50"
            >
              {loading ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-[#D6B477] hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
