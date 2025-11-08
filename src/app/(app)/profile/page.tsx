"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { ChevronRight, LogOut, Heart, FileText, Utensils } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/firebase";

const menuItems = [
  { label: "Daily Intake", icon: Utensils, href: "/daily-intake" },
  { label: "My Meals", icon: Utensils, href: "/my-meals" },
  { label: "Nutrition Report", icon: FileText, href: "/progress" },
  { label: "Favorites Food", icon: Heart, href: "/favorites" },
];

export default function ProfilePage() {
  const router = useRouter();
  const auth = useAuth();
  
  const handleLogout = () => {
    if (auth) {
      auth.signOut().then(() => {
        router.push('/login');
      });
    }
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronRight className="h-6 w-6 rotate-180" />
        </Button>
        <h1 className="text-xl font-bold">
          My Profile
        </h1>
        <Button variant="ghost" size="icon">
            <div className="h-6 w-6 bg-primary/20 rounded-full"/>
        </Button>
      </div>

      <div className="text-center mb-8">
        <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary">
            <AvatarImage src="https://picsum.photos/seed/akshay/200" alt="Akshay Rajput" />
            <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <h2 className="text-2xl font-bold">Akshay Rajput</h2>
        <p className="text-muted-foreground">akshay.rajput@example.com</p>
      </div>

      <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
                {menuItems.map(item => (
                    <Link href={item.href} key={item.label}>
                       <div className="flex items-center p-3 hover:bg-secondary rounded-lg">
                           <div className="bg-primary/10 text-primary p-2 rounded-full">
                               <item.icon className="h-5 w-5" />
                           </div>
                           <span className="ml-4 font-semibold">{item.label}</span>
                           <ChevronRight className="ml-auto h-5 w-5 text-muted-foreground" />
                       </div>
                    </Link>
                ))}
                 <div className="flex items-center p-3 hover:bg-secondary rounded-lg cursor-pointer" onClick={handleLogout}>
                    <div className="bg-primary/10 text-primary p-2 rounded-full">
                        <LogOut className="h-5 w-5" />
                    </div>
                    <span className="ml-4 font-semibold">Log out</span>
                    <ChevronRight className="ml-auto h-5 w-5 text-muted-foreground" />
                </div>
            </div>
          </CardContent>
      </Card>
    </div>
  );
}
