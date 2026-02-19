"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import UserMenu from "@/app/components/userMenu";

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export default function Navbar() {
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(getCookie("lexledger_authed") === "1");
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#111B45]/95 backdrop-blur supports-[backdrop-filter]:bg-[#111B45]/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-wide text-white">
          Cagatin and Cagatin Law Firm
        </Link>

        <div className="flex items-center gap-6 text-sm text-white/90">
          <Link href="/about" className="hover:text-white">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-white">
            Contact Us
          </Link>

          {!authed ? (
            <Link
              href="/login"
              className="rounded-full border border-white/30 px-4 py-1.5 hover:border-white/60 hover:text-white"
            >
              Log In
            </Link>
          ) : (
            <UserMenu />
          )}
        </div>
      </nav>
    </header>
  );
}