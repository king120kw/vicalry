
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BarChart, CircleUser, Search, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/progress", icon: BarChart, label: "Report" },
  { href: "/scan-food", icon: PlusCircle, label: "Scan" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/profile", icon: CircleUser, label: "Profile" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen bg-background">
      <main className="flex-1 overflow-y-auto pb-24 p-4 md:p-6">{children}</main>
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-inner">
        <nav className="relative flex items-center justify-around h-20 max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const isScanButton = item.label === "Scan";
            return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-1 transition-all ${
                    isScanButton ? "-mt-10" : ""
                  }`}
                >
                    <div className={`flex flex-col items-center justify-center rounded-full transition-all duration-300 ${isScanButton ? 'w-20 h-20 bg-primary text-primary-foreground shadow-lg' : 'w-16 h-16'}`}>
                        <item.icon className={`${isScanButton ? "h-10 w-10" : "h-6 w-6"} ${isActive && !isScanButton ? "text-primary" : isScanButton ? "" : "text-muted-foreground"}`} />
                    </div>
                  <span className={`text-xs mt-1 ${isActive && !isScanButton ? "text-primary font-bold" : "text-muted-foreground"}`}>{item.label}</span>
                </Link>
            )
          })}
        </nav>
      </footer>
    </div>
  );
}
