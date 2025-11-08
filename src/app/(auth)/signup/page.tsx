"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function SignupPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsPending(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/onboarding");
    } catch (error: any) {
      console.error("Signup failed:", error);
      let description = "Could not create account. Please try again.";
      if (error.code === 'auth/email-already-in-use') {
        description = "This email address is already in use. Please try logging in.";
      }
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: description,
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
      <h1 className="text-2xl font-bold text-center mb-2">Create an account</h1>
      <p className="text-muted-foreground text-center mb-8">Let's get started</p>
        <form onSubmit={handleSignup}>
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
            </div>
            <div className="flex flex-col gap-4 mt-8">
                <Button className="w-full bg-primary text-black font-bold h-12 rounded-full" type="submit" disabled={isPending}>
                    {isPending ? 'Creating Account...' : 'Sign Up'}
                </Button>
                <div className="text-center text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="font-bold text-primary">
                    Login
                    </Link>
                </div>
            </div>
        </form>
    </div>
  );
}
