import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/icons';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.imageHint.includes('healthy food'));

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold text-primary">
            <AppLogo className="h-8 w-8" />
            <span>VicCalary</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-32">
            <div className="text-center lg:text-left">
              <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                Nourish Your Body,
                <span className="text-primary"> Elevate Your Soul</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                VicCalary is your personal guide to balanced nutrition and spiritual wellness. Track your meals with AI, get personalized insights, and find daily inspiration.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
              </div>
            </div>
            {heroImage && (
              <div className="relative aspect-square max-w-md mx-auto lg:max-w-none lg:w-full">
                <Image
                  src={heroImage.imageUrl}
                  alt="A vibrant salad bowl"
                  fill
                  className="object-cover rounded-3xl"
                  data-ai-hint={heroImage.imageHint}
                />
              </div>
            )}
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} VicCalary. All rights reserved.</p>
      </footer>
    </div>
  );
}
