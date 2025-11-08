"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLogo } from '@/components/icons';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '@/firebase';

export default function WelcomePage() {
  const router = useRouter();
  const auth = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Auth is not initialized yet, wait.
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      if (user) {
        // User is signed in, redirect to dashboard.
        router.replace('/dashboard');
      } else {
        // User is signed out, redirect to login.
        router.replace('/login');
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [auth, router]);
  
  // Render a loading state while we check auth status
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-secondary text-foreground overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-4">
        <AppLogo className="h-32 w-32 text-primary" />
         <p className="mt-4 text-lg text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}