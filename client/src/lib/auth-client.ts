import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";

/** Better Auth client — same-origin requests, so no base URL is needed. */
export const authClient = createAuthClient({
  // Makes the custom "role" and "phone" fields known to the client.
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
