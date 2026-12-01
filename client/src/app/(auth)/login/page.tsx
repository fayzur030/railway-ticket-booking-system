import React from "react";

/**
 * Login page — URL: /login
 * Rendered inside the (auth) layout (no Navbar / Footer).
 */
const Login = () => {
  return (
    <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
      <h1 className="text-2xl font-bold">Login</h1>
      <p className="mt-2 text-muted-foreground">
        Sign in to book tickets — form coming soon.
      </p>
    </div>
  );
};

export default Login;
