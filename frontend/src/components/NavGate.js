"use client";

import { usePathname } from "next/navigation";
import Navbar from "./navbar";

export default function NavGate() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  if (isAdmin) return null;
  return <Navbar />;
}
