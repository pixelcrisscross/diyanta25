"use client";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sprout } from "lucide-react";
import Link from "next/link";
import { UserNav } from "./user-nav";

export function Header() {

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
        <Sprout className="h-6 w-6 text-primary" />
        <span className="font-headline">MindBloom</span>
      </Link>
      <div className="ml-auto">
        <UserNav />
      </div>
    </header>
  );
}
