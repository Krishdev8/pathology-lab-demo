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
      className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)]"
    >
      <label htmlFor="home-q" className="sr-only">{label}</label>
      <IconSearch className="size-5 shrink-0 text-muted" />
      <input
        id="home-q"
        name="q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        className="h-12 w-full bg-transparent text-[17px] text-ink outline-none placeholder:text-muted/80"
      />
      <button type="submit" className="h-12 shrink-0 rounded-full bg-brand px-5 text-[16px] font-bold text-white hover:bg-brand-dark sm:px-7">{button}</button>
    </form>
  );
}
