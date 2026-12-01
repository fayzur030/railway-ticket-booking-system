import React from "react";

/**
 * Train Search page — URL: /trains
 * Rendered inside the (main) layout (Navbar + Footer).
 */
const Trains = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Search Trains</h1>
      <p className="mt-2 text-muted-foreground">
        Find trains between stations — search form coming soon.
      </p>
    </div>
  );
};

export default Trains;
