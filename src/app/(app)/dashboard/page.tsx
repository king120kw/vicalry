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
import { Progress } from '@/components/ui/progress';

const coreFeatures = [
  {
    href: '/scan-food',
    icon: Camera,
    label: 'Camera',
  },
  {
    href: '/scan-product',
    icon: Barcode,
    label: 'Barcode',
  },
  {
    href: '/cook',
    icon: ChefHat,
    label: 'Cook',
  },
  {
    href: '/budget',
    icon: Wallet,
    label: 'Budget',
  },
];

const suggestedFoods = [
    { id: 1, name: 'Oatmeal with Berries', type: 'Breakfast', calories: 320, image: 'https://picsum.photos/seed/oats/400/300', imageHint: 'oatmeal berries' },
    { id: 2, name: 'Grilled Chicken Salad', type: 'Lunch', calories: 450, image: 'https://picsum.photos/seed/salad/400/300', imageHint: 'chicken salad' },
    { id: 3, name: 'Salmon with Asparagus', type: 'Dinner', calories: 550, image: 'https://picsum.photos/seed/salmon/400/300', imageHint: 'salmon asparagus' },
    { id: 4, name: 'Avocado Toast', type: 'Breakfast', calories: 280, image: 'https://picsum.photos/seed/avocado-toast/400/300', imageHint: 'avocado toast' },
    { id: 5, name: 'Nasi Uduk', type: 'Breakfast', calories: 450, image: 'https://picsum.photos/seed/nasi-uduk/400/300', imageHint: 'nasi uduk' },
    { id: 6, name: 'Gado-gado', type: 'Lunch', calories: 350, image: 'https://picsum.photos/seed/gado-gado/400/300', imageHint: 'gado gado' },
    { id: 7, name: 'Tofu Stir-fry', type: 'Dinner', calories: 400, image: 'https://picsum.photos/seed/tofu-stirfry/400/300', imageHint: 'tofu stirfry' },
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
        <div>
          <h1 className="text-xl font-bold">
            Hey {user?.displayName || 'Najib'}, welcome back!
          </h1>
          <p className="text-sm text-muted-foreground">Here’s your current nutrition progress today.</p>
        </div>
         <Avatar className="h-10 w-10">
          <AvatarImage
            src={user?.photoURL || 'https://picsum.photos/seed/2/100/100'}
            data-ai-hint="profile picture"
          />
          <AvatarFallback>
            {user?.displayName?.charAt(0) || 'N'}
          </AvatarFallback>
        </Avatar>
      </header>
      
      <div>
        <Progress value={40} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>850 kcal</span>
          <span>Goal: 2200 kcal</span>
        </div>
      </div>


      {/* Core Feature Row */}
      <Card>
        <CardContent className="p-2">
            <div className="grid grid-cols-4 gap-1 text-center">
                {coreFeatures.map((feature) => (
                <Link href={feature.href} key={feature.label}>
                    <div className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-secondary transition-colors aspect-square justify-center">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                        <feature.icon className="h-6 w-6" />
                    </div>
                    <p className="font-semibold text-sm">{feature.label}</p>
                    </div>
                </Link>
                ))}
            </div>
        </CardContent>
      </Card>
      
       {/* Calendar Section */}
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
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-foreground" />
            </Carousel>
       </div>

    </div>
  );
}
