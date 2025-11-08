"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Plus, BarChart, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home },
  { href: "/search", icon: Search },
  { href: "/add", icon: Plus },
  { href: "/progress", icon: BarChart },
  { href: "/profile", icon: User },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen bg-background">
      <main className="flex-1 overflow-y-auto pb-24">{children}</main>
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-inner">
        <nav className="relative flex items-center justify-around h-20 max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            if (item.href === '/add') {
                return (
                    <Link key={item.href} href={item.href} className="-mt-8">
                        <div className="bg-primary text-black rounded-full h-16 w-16 flex items-center justify-center shadow-lg shadow-primary/50">
                            <item.icon className="h-8 w-8" />
                        </div>
                    </Link>
                )
            }
            return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center justify-center gap-1 transition-all w-16 h-16"
                >
                  <item.icon className={cn("h-6 w-6", isActive ? "text-primary" : "text-muted-foreground")} />
                </Link>
            )
          })}
        </nav>
      </footer>
    </div>
  );
}
