import type { Metadata } from "next";
import Link from "next/link";
import { LogoutButton } from "../components/logout-button";
import { getCurrentApplicationSession } from "../lib/auth-session";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finance Chatbot MVP",
  description:
    "Sprint 2 chat interface for the finance chatbot MVP with protected conversation workspace behavior."
};

export default async function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getCurrentApplicationSession();

  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="site-nav">
              <Link className="brand-mark" href="/">
                Finance Chatbot MVP
              </Link>
              <nav className="nav-links" aria-label="Primary">
                <Link href="/">Overview</Link>
                <Link href="/chat">Chat Workspace</Link>
                {session ? (
                  <>
                    <span className="session-pill">{session.email}</span>
                    <LogoutButton />
                  </>
                ) : (
                  <Link className="button-link" href="/login">
                    Log In
                  </Link>
                )}
              </nav>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
