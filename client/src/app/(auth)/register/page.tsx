import React from "react";

/**
 * Register page — URL: /register
 * Rendered inside the (auth) layout (no Navbar / Footer).
 */
const Register = () => {
  return (
    <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
      <h1 className="text-2xl font-bold">Sign Up</h1>
      <p className="mt-2 text-muted-foreground">
        Create an account to start booking — form coming soon.
      </p>
    </div>
  );
};

export default Register;
