"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLogo } from '@/components/icons';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '@/firebase';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function WelcomePage() {
  const router = useRouter();
  const auth = useAuth();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      if (user) {
        // To avoid flash of welcome screen for logged in users
        // router.replace('/dashboard');
      } else {
        // No user, show the welcome screen
        setShow(true);
      }
    });

    // Simple auto-redirect for already logged-in users on first load
    if (auth.currentUser) {
        router.replace('/dashboard');
    } else {
        setShow(true);
    }

    return () => unsubscribe();
  }, [auth, router]);
  
  if (!show) {
    return null; // Or a loading spinner
  }

  return (
    <div className="relative flex flex-col items-center justify-between min-h-screen w-full bg-background text-foreground overflow-hidden p-6">
        <div className="w-full" />
      
      <div className="relative z-20 flex flex-col items-center justify-center flex-grow text-center px-4">
        <div className="relative h-48 w-48">
            <Image src="https://picsum.photos/seed/bowl/200" alt="fruit bowl" fill className="object-contain" />
        </div>
        <h1 className="text-3xl font-bold mt-4">Track Your Nutrition, <br/>Transform Your <span className="text-primary">Health</span></h1>
        <p className="mt-2 text-md text-muted-foreground">Stay healthy by tracking every meal.</p>
      </div>

      <div className="relative z-20 w-full p-6 space-y-4">
        <Button asChild size="lg" className="w-full font-bold text-lg h-14 rounded-full bg-primary text-black hover:bg-primary/90">
            <Link href="/signup">Continue <ChevronRight className="ml-2" /></Link>
        </Button>
        <Button asChild variant="ghost" size="lg" className="w-full font-bold text-lg h-14 rounded-full">
            <Link href="/login">Skip</Link>
        </Button>
      </div>
    </div>
  );
}
