'use client';

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Camera,
  Wallet,
  MessageSquare,
  Calendar,
  User as UserIcon,
  BookOpen,
  ChefHat,
  Barcode,
} from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { useUser } from '@/firebase';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useState, useEffect } from 'react';
import { Calendar as CalendarComponent } from "@/components/ui/calendar"


const coreFeatures = [
  {
    href: '/scan-food',
    icon: Camera,
    label: 'Food Tracker',
  },
  {
    href: '/budget',
    icon: Wallet,
    label: 'Budget',
  },
  {
    href: '/chat',
    icon: MessageSquare,
    label: 'Chat',
  },
  {
    href: '/calendar',
    icon: Calendar,
    label: 'Calendar',
  },
  {
    href: '/profile',
    icon: UserIcon,
    label: 'Profile',
  },
];

const suggestedFoods = [
    { id: 1, name: 'Oatmeal with Berries', type: 'Breakfast', calories: 320, image: 'https://picsum.photos/seed/oats/400/300', imageHint: 'oatmeal berries' },
    { id: 2, name: 'Grilled Chicken Salad', type: 'Lunch', calories: 450, image: 'https://picsum.photos/seed/salad/400/300', imageHint: 'chicken salad' },
    { id: 3, name: 'Salmon with Asparagus', type: 'Dinner', calories: 550, image: 'https://picsum.photos/seed/salmon/400/300', imageHint: 'salmon asparagus' },
    { id: 4, name: 'Avocado Toast', type: 'Breakfast', calories: 280, image: 'https://picsum.photos/seed/avocado-toast/400/300', imageHint: 'avocado toast' },
]

export default function DashboardPage() {
  const { user } = useUser();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [greeting, setGreeting] = useState('');
  
  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return "Good Morning";
      if (hour < 18) return "Good Afternoon";
      return "Good Evening";
    }
    setGreeting(getGreeting());
  }, []);

  return (
    <div className="space-y-6 p-4">
      {/* Header Section */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
           <Avatar className="h-10 w-10">
            <AvatarImage
              src={user?.photoURL || 'https://picsum.photos/seed/2/100/100'}
              data-ai-hint="profile picture"
            />
            <AvatarFallback>
              {user?.displayName?.charAt(0) || 'N'}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold font-headline">
              {greeting}, {user?.displayName?.split(' ')[0] || 'Najib'}!
            </h1>
             <p className="text-sm text-muted-foreground">Let's make today a healthy day!</p>
          </div>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
      </header>

      {/* Core Feature Row */}
      <div className="grid grid-cols-5 gap-2 text-center">
        {coreFeatures.map((feature) => (
          <Link href={feature.href} key={feature.label}>
            <div className="flex flex-col items-center gap-2 p-2 rounded-2xl hover:bg-secondary transition-colors aspect-square justify-center">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <feature.icon className="h-5 w-5" />
              </div>
              <p className="font-semibold text-xs">{feature.label}</p>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Food Suggestion Carousel */}
       <div>
         <Carousel 
            opts={{ loop: true, align: 'center' }} 
            className="w-full max-w-sm mx-auto"
        >
            <CarouselContent className="-ml-2">
                {suggestedFoods.map((food) => (
                <CarouselItem key={food.id} className="pl-4 basis-3/4 md:basis-1/2">
                    <Card className="rounded-2xl overflow-hidden group shadow-lg">
                        <div className="relative h-48 w-full">
                             <Image src={food.image} alt={food.name} fill className="object-cover transition-transform group-hover:scale-105" data-ai-hint={food.imageHint}/>
                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                             <div className="absolute bottom-2 left-4 text-white">
                                <h3 className="font-bold text-lg">{food.name}</h3>
                                <p className="text-sm">{food.calories} kcal</p>
                             </div>
                        </div>
                    </Card>
                </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            </Carousel>
       </div>

      {/* Progress Calendar */}
      <Card>
        <CardContent className="p-2">
            <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
            />
        </CardContent>
      </Card>

    </div>
  );
}
