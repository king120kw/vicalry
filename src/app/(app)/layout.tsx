"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Calendar, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/chat", icon: MessageSquare, label: "Chat" },
  { href: "/calendar", icon: Calendar, label: "Calendar" },
  { href: "/profile", icon: UserIcon, label: "Profile" },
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
            return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("flex flex-col items-center justify-center gap-1 transition-all w-20 h-16 rounded-lg transform active:scale-95", isActive ? "text-primary scale-105" : "text-muted-foreground hover:text-primary/80")}
                >
                  <item.icon className={cn("h-6 w-6 transition-transform", isActive ? "scale-110" : "")} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
            )
          })}
        </nav>
      </footer>
    </div>
  );
}
