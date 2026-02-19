"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();

  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function setCookie(name, value, maxAgeSeconds = 60 * 60 * 8) {
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
  }

  function handleSubmit(e) {
    e.preventDefault();

    setCookie("lexledger_authed", "1");
    setCookie("lexledger_role", role);

    if (role === "client") {
      router.push("/dashboard/client");
    } else {
      router.push("/dashboard/portal");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-700">
          I am a:
        </label>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <RoleOption
            label="Client"
            value="client"
            checked={role === "client"}
            onChange={() => setRole("client")}
          />
          <RoleOption
            label="Lawyer"
            value="lawyer"
            checked={role === "lawyer"}
            onChange={() => setRole("lawyer")}
          />
          <RoleOption
            label="Staff"
            value="staff"
            checked={role === "staff"}
            onChange={() => setRole("staff")}
          />
        </div>
      </div>

      <Field
        label="Email"
        type="email"
        placeholder="name@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Field
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="w-full rounded-full bg-[#111B45] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#111B45]/35"
      >
        Log In
      </button>

      <p className="text-center text-xs text-slate-500">
        Demo login flow: role-based redirect only (no verification yet).
      </p>
    </form>
  );
}

function RoleOption({ label, value, checked, onChange }) {
  return (
    <label
      className={[
        "flex cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition",
        checked
          ? "border-[#111B45] bg-[#111B45]/5 text-[#111B45]"
          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
      ].join(" ")}
    >
      <input
        type="radio"
        name="role"
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {label}
    </label>
  );
}

function Field({ label, type = "text", placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
      />
    </div>
  );
}