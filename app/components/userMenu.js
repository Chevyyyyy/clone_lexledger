"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function clearCookie(name) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export default function UserMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setRole(getCookie("lexledger_role"));
  }, []);

  useEffect(() => {
    function onDocClick(e) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const dashboardHref = role === "client" ? "/dashboard/client" : "/dashboard/portal";

  function logout() {
    clearCookie("lexledger_authed");
    clearCookie("lexledger_role");
    setOpen(false);
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/30"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open user menu"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4.5A1.5 1.5 0 0 0 5.5 20h13A1.5 1.5 0 0 0 20 18.5C20 16 16.42 14 12 14Z" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
          role="menu"
        >
          <div className="flex items-center gap-3 border-b border-slate-100 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4.5A1.5 1.5 0 0 0 5.5 20h13A1.5 1.5 0 0 0 20 18.5C20 16 16.42 14 12 14Z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">Signed in</p>
              <p className="text-xs text-slate-500">
                Role: {role ? role.toUpperCase() : "—"}
              </p>
            </div>
          </div>

          <div className="p-2">
            <MenuLink href={dashboardHref} label="Dashboard" />
            <MenuLink href="/account" label="Account (placeholder)" />
            <MenuLink href="/settings" label="Settings (placeholder)" />
          </div>

          <div className="border-t border-slate-100 p-2">
            <button
              onClick={logout}
              className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              role="menuitem"
            >
              Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuLink({ href, label }) {
  return (
    <Link
      href={href}
      className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      role="menuitem"
    >
      {label}
    </Link>
  );
}