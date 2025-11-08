"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppLogo } from '@/components/icons';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '@/firebase';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function WelcomePage() {
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      if (user) {
        router.replace('/dashboard');
      }
    });

    return () => unsubscribe();
  }, [auth, router]);
  
  return (
    <div className="relative flex flex-col items-center justify-between min-h-screen w-full bg-background text-foreground overflow-hidden">
      <Image 
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZHxlbnwwfHx8fDE3NjI1MDMxNDR8MA"
        alt="Healthy food background"
        fill
        className="object-cover z-0"
        data-ai-hint="healthy food background"
      />
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      <div className="relative z-20 flex flex-col items-center justify-center flex-grow text-center px-4 text-white">
        <AppLogo className="h-32 w-32 text-primary" />
        <h1 className="text-5xl font-headline font-bold mt-4">VicCalary</h1>
        <p className="mt-2 text-lg text-white/90">Nutrition and spirituality for a balanced life.</p>
      </div>

      <div className="relative z-20 w-full p-6">
        <Button asChild size="lg" className="w-full font-bold text-lg h-14 rounded-full">
            <Link href="/signup">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
