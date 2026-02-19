"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ClientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-200 bg-white px-4 py-6">
      <p className="mb-8 text-lg font-semibold text-[#111B45]">
        Client Dashboard
      </p>

      <nav className="space-y-2 text-sm">
        <Item href="/dashboard/client/my-cases" active={pathname.includes("my-cases")}>
          My Cases
        </Item>

        <Item href="/dashboard/client/consultations" active={pathname.includes("consultations")}>
          Book Consultations
        </Item>

        <Item href="/dashboard/client/payments" active={pathname.includes("payments")}>
          Payment History
        </Item>
      </nav>
    </aside>
  );
}

function Item({ href, active, children }) {
  return (
    <Link
      href={href}
      className={[
        "block rounded-xl px-4 py-2 font-medium transition",
        active
          ? "bg-[#111B45]/10 text-[#111B45]"
          : "text-slate-700 hover:bg-slate-100",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}