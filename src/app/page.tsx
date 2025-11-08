
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { AppLogo } from '@/components/icons';

export default function WelcomePage() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-secondary text-foreground overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-4 -mt-20">
        <AppLogo className="h-32 w-32 text-primary" />
        <h1 className="text-5xl md:text-6xl font-headline font-bold leading-tight mt-4 text-primary">
          VicCalary
        </h1>
        <p className="mt-2 text-lg md:text-xl max-w-md text-muted-foreground">
          Nutrition meets spirituality
        </p>
      </div>

      <div className="relative z-10 w-full p-6 sm:p-10">
        <Button asChild size="lg" className="w-full rounded-full text-lg h-14 bg-primary text-primary-foreground font-bold hover:bg-primary/90">
          <Link href="/signup">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
