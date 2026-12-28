"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconSearch } from "./icons";

export function HomeSearch({ action, label, placeholder, button }: { action: string; label: string; placeholder: string; button: string }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  return (
    <form
      role="search"
      action={action}
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`${action}${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
      }}
      className="flex gap-2"
    >
      <label htmlFor="home-q" className="sr-only">{label}</label>
      <div className="relative flex-1">
        <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          id="home-q"
          name="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="search"
          className="h-14 w-full rounded-xl border-2 border-rule bg-white pl-11 pr-3 text-[17px] outline-none placeholder:text-muted/80 focus:border-brand"
        />
      </div>
      <button type="submit" className="h-14 shrink-0 rounded-xl bg-brand px-5 text-[17px] font-semibold text-white hover:bg-brand-dark">{button}</button>
    </form>
  );
}
