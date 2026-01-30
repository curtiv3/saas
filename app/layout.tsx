import "./globals.css";
import { ReactNode } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SignOutButton from "@/components/SignOutButton";

export const metadata = {
  title: "SpecGuard",
  description: "Detect breaking OpenAPI changes in seconds."
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <header className="border-b border-slate-800 bg-slate-950/80">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold text-white">
              SpecGuard
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/pricing" className="text-slate-300 hover:text-white">
                Pricing
              </Link>
              {session ? (
                <>
                  <Link href="/dashboard" className="rounded bg-indigo-500 px-3 py-1 text-white">
                    Dashboard
                  </Link>
                  <SignOutButton />
                </>
              ) : (
                <>
                  <Link href="/login" className="text-slate-300 hover:text-white">
                    Log in
                  </Link>
                  <Link href="/register" className="rounded bg-indigo-500 px-3 py-1 text-white">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
          SpecGuard © {new Date().getFullYear()} — Detect OpenAPI breaking changes.
        </footer>
      </body>
    </html>
  );
}
