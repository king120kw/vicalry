"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { ChevronRight, LogOut, Heart, FileText, Utensils, Settings, User as UserIcon, Shield } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useUser } from "@/firebase";

const menuItems = [
  { label: "Account Settings", icon: UserIcon, href: "/profile/account" },
  { label: "My Meals", icon: Utensils, href: "/my-meals" },
  { label: "Privacy & Security", icon: Shield, href: "/profile/privacy" },
  { label: "Favorites Food", icon: Heart, href: "/favorites" },
];

export default function ProfilePage() {
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  
  const handleLogout = () => {
    if (auth) {
      auth.signOut().then(() => {
        router.push('/login');
      });
    }
  }

  return (
    <div className="p-4">
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold">
          My Profile
        </h1>
      </div>

      <div className="text-center mb-8">
        <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary">
            <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/akshay/200"} alt={user?.displayName || "User"} />
            <AvatarFallback>{user?.displayName?.charAt(0) || "U"}</AvatarFallback>
        </Avatar>
        <h2 className="text-2xl font-bold">{user?.displayName || "Akshay Rajput"}</h2>
        <p className="text-muted-foreground">{user?.email}</p>
         <Button variant="outline" size="sm" className="mt-4 rounded-full">Edit Profile</Button>
      </div>

      <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
                {menuItems.map(item => (
                    <Link href={item.href} key={item.label}>
                       <div className="flex items-center p-3 hover:bg-secondary rounded-lg">
                           <div className="bg-primary/10 text-primary p-2 rounded-lg">
                               <item.icon className="h-5 w-5" />
                           </div>
                           <span className="ml-4 font-semibold">{item.label}</span>
                           <ChevronRight className="ml-auto h-5 w-5 text-muted-foreground" />
                       </div>
                    </Link>
                ))}
            </div>
          </CardContent>
      </Card>
      
       <Card className="mt-4">
          <CardContent className="p-4">
            <div className="space-y-2">
                <Link href="/settings">
                    <div className="flex items-center p-3 hover:bg-secondary rounded-lg">
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <Settings className="h-5 w-5" />
                        </div>
                        <span className="ml-4 font-semibold">Settings</span>
                        <ChevronRight className="ml-auto h-5 w-5 text-muted-foreground" />
                    </div>
                </Link>
                 <div className="flex items-center p-3 hover:bg-secondary rounded-lg cursor-pointer text-destructive" onClick={handleLogout}>
                    <div className="bg-destructive/10 text-destructive p-2 rounded-lg">
                        <LogOut className="h-5 w-5" />
                    </div>
                    <span className="ml-4 font-semibold">Log out</span>
                    <ChevronRight className="ml-auto h-5 w-5" />
                </div>
            </div>
          </CardContent>
      </Card>

    </div>
  );
}
