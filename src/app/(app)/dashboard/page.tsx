'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Camera,
  Wallet,
  MessageSquare,
  Calendar as CalendarIcon,
  User as UserIcon,
  BookOpen,
  ChefHat,
  Barcode,
  Search,
  Plus,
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
import { Calendar } from "@/components/ui/calendar"
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import foodData from '@/lib/placeholder-images.json';

const coreFeatures = [
  {
    href: '/scan-food',
    icon: Camera,
    label: 'Food Tracker',
  },
  {
    href: '/scan-product',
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
    icon: CalendarIcon,
    label: 'Calendar',
  },
    {
    href: '/profile',
    icon: UserIcon,
    label: 'Profile',
  },
];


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
         <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12 border-2 border-primary">
            <AvatarImage
                src={user?.photoURL || "https://picsum.photos/seed/user/100"}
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
      </header>

      <Card className="bg-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle>Today's Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">850/2200 kcal</span>
            <span className="text-sm font-medium text-primary">40%</span>
          </div>
          <Progress value={40} className="mt-2 h-2" />
        </CardContent>
      </Card>
      
      {/* Core Feature Row */}
        <div className="grid grid-cols-5 gap-2 text-center">
            {coreFeatures.map((feature) => (
            <Link href={feature.href} key={feature.label}>
                <div className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-secondary transition-colors aspect-square justify-center">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <feature.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold text-xs">{feature.label}</p>
                </div>
            </Link>
            ))}
        </div>
      
       {/* Calendar Section */}
      <Card>
        <CardContent className="p-2">
            <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
            />
        </CardContent>
      </Card>

      {/* Daily Guidance */}
      <Card className="bg-primary/10 border-primary/20">
        <CardContent className="p-4 flex items-center gap-4">
            <BookOpen className="h-6 w-6 text-primary"/>
            <div>
                <p className="font-semibold">You’ve hit 75% of your calorie target today!</p>
                <p className="text-sm text-muted-foreground">Keep up the great work.</p>
            </div>
        </CardContent>
      </Card>


      {/* Food Suggestion Carousel */}
       <div>
        <h2 className="text-lg font-bold mb-2">Food Suggestions</h2>
         <Carousel 
            opts={{ loop: true, align: 'start' }} 
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {foodData.foodImages.map((food) => (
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
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            </Carousel>
       </div>

    </div>
  );
}
