"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

export function LogoutButton() {
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    await signOut({ callbackUrl: "/" });
  }

  return (
    <button
      className="ghost-button"
      onClick={() => void handleSignOut()}
      type="button"
    >
      {isSigningOut ? "Signing Out..." : "Sign Out"}
    </button>
  );
}
