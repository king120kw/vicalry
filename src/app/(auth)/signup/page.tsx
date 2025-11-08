"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppLogo } from "@/components/icons";

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/onboarding");
  };

  return (
    <div className="w-full max-w-md p-4">
        <div className="text-center mb-8">
            <AppLogo className="h-20 w-20 mx-auto text-primary" />
            <h1 className="text-3xl font-headline font-bold mt-4">Create an Account</h1>
            <p className="text-muted-foreground">Start your journey to a balanced life.</p>
        </div>
        <Card className="shadow-2xl">
        <form onSubmit={handleSignup}>
            <CardContent className="grid gap-4 pt-6">
            <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" type="text" placeholder="Aisha Ahmed" required className="bg-background"/>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="aisha.ahmed@example.com" required className="bg-background"/>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required className="bg-background"/>
            </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold" type="submit">
                Create Account
            </Button>
            <div className="text-center text-sm">
                Already have an account?{" "}
                <Link href="/login" className="underline text-primary">
                Log In
                </Link>
            </div>
            </CardFooter>
        </form>
        </Card>
    </div>
  );
}
