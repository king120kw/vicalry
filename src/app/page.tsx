
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function WelcomePage() {
  return (
    <div className="relative flex flex-col items-center justify-between min-h-screen w-full bg-black text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop"
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="opacity-40"
      />

      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold font-headline leading-tight">
          Calorie <span className="text-primary">Tracker</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-md">
          The best way to track your calories and stay healthy.
        </p>
      </div>

      <div className="relative z-10 w-full p-6 sm:p-10">
        <Button asChild size="lg" className="w-full rounded-full text-lg h-14 bg-gradient-to-r from-primary to-orange-400 text-white font-bold">
          <Link href="/onboarding">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
