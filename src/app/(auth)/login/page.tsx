"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { useAuth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsPending(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Login failed:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Please check your credentials and try again.",
      });
    } finally {
        setIsPending(false);
    }
  };

  return (
    <div className="w-full max-w-md p-4 flex flex-col justify-center min-h-screen">
      <div className="text-center mb-8">
        <Image src="https://i.imgur.com/L4u2395.jpeg" alt="VicCalary Logo" width={120} height={120} className="mx-auto rounded-full" />
        <h1 className="text-3xl font-bold mt-4 font-headline">VicCalary</h1>
      </div>
      <h1 className="text-2xl font-bold text-center mb-2">Welcome Back!</h1>
      <p className="text-muted-foreground text-center mb-8">Login to your account</p>
      <form onSubmit={handleLogin}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Input 
                id="email" 
                type="email" 
                placeholder="Email" 
                required 
                className="bg-secondary h-12"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div className="grid gap-2">
              <Input 
                id="password" 
                type="password" 
                placeholder="Password"
                required 
                className="bg-secondary h-12" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <Link href="#" className="text-primary text-sm font-semibold text-right">
              Forgot Password?
            </Link>
          </div>
          <div className="flex flex-col gap-4 mt-8">
            <Button className="w-full bg-primary text-black font-bold h-12 rounded-full" type="submit" disabled={isPending}>
              {isPending ? 'Logging in...' : 'Login'}
            </Button>
            <div className="text-center text-sm">
              Don’t have an account?{" "}
              <Link href="/signup" className="font-bold text-primary">
                Sign up
              </Link>
            </div>
          </div>
        </form>
    </div>
  );
}
