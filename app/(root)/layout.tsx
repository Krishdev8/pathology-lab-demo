import type { ReactNode } from "react";
import { Html } from "@/components/Html";
export default function Layout({ children }: { children: ReactNode }) {
  return <Html lang="en">{children}</Html>;
}
