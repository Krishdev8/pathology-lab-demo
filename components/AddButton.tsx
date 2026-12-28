"use client";
import { useSelection } from "@/lib/selection";
import { IconCheck } from "./icons";

export function AddButton({ id, scope, add, added, label, className = "" }: { id: string; scope: string; add: string; added: string; label: string; className?: string }) {
  const sel = useSelection(scope);
  const on = sel.has(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? added : add}: ${label}`}
      onClick={() => sel.toggle(id)}
      className={`inline-flex min-h-11 min-w-[88px] items-center justify-center gap-1.5 rounded-full border-2 px-4 text-[15px] font-bold transition-colors ${
        on ? "border-action bg-action text-white" : "border-brand bg-white text-brand hover:bg-sky"
      } ${className}`}
    >
      {on ? <IconCheck className="size-4" /> : <span aria-hidden className="text-lg leading-none">+</span>}
      {on ? added : add}
    </button>
  );
}
