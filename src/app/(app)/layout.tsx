
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BarChart, CircleUser, Scan, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/progress", icon: BarChart, label: "Report" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/profile", icon: CircleUser, label: "Profile" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen">
      <main className="flex-1 overflow-y-auto pb-24">{children}</main>
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t">
        <nav className="relative flex items-center justify-around h-20">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 transition-colors ${
                pathname === item.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
          <div className="absolute -top-8 flex justify-center">
            <Button asChild variant="default" className="rounded-full w-16 h-16 bg-gradient-to-r from-primary to-orange-400 shadow-lg">
                <Link href="/scan-food">
                    <Plus className="h-8 w-8" />
                </Link>
            </Button>
          </div>
        </nav>
      </footer>
    </div>
  );
}
