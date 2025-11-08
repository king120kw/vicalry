'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Camera,
  Barcode,
  ChefHat,
  Wallet,
  ChevronRight,
  Moon,
  Sun,
} from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { useUser } from '@/firebase';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useState, useEffect } from 'react';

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
]

export default function DashboardPage() {
  const { user } = useUser();
  const [greeting, setGreeting] = useState('');
  const [greetingIcon, setGreetingIcon] = useState<React.ReactNode>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
      setGreetingIcon(<Sun className="h-5 w-5 text-yellow-400" />);
    } else if (hour < 18) {
      setGreeting('Good Afternoon');
      setGreetingIcon(<Sun className="h-5 w-5 text-orange-400" />);
    } else {
      setGreeting('Good Evening');
      setGreetingIcon(<Moon className="h-5 w-5 text-blue-300" />);
    }
  }, []);

  return (
    <div className="space-y-6 p-4">
      {/* Time-aware welcome bar */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
                <p className="text-lg text-muted-foreground">{greeting}</p>
                {greetingIcon}
            </div>
            <h1 className="text-2xl font-bold font-headline">
              {user?.displayName || 'Najib'}
            </h1>
          </div>
        </div>
        <Link href="/profile">
          <Avatar className="h-12 w-12 border-2 border-primary">
            <AvatarImage
              src={user?.photoURL || 'https://picsum.photos/seed/2/100/100'}
              data-ai-hint="profile picture"
            />
            <AvatarFallback>
              {user?.displayName?.charAt(0) || 'N'}
            </AvatarFallback>
          </Avatar>
        </Link>
      </header>

      {/* Hero Progress Card */}
      <Card className="shadow-lg rounded-2xl overflow-hidden">
        <CardContent className="p-6 flex items-center gap-4 bg-gradient-to-br from-primary/10 to-background">
            <div className="relative">
                <svg className="h-24 w-24" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(var(--secondary))" strokeWidth="12" />
                    <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(var(--primary))" strokeWidth="12" strokeDasharray="339.292" strokeDashoffset={339.292 * (1 - 850 / 2200)} strokeLinecap="round" transform="rotate(-90 60 60)" />
                </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">850</span>
                    <span className="text-xs text-muted-foreground">kcal</span>
                </div>
            </div>
            <div className="flex-1 space-y-1">
                <p className="text-muted-foreground text-sm">Today's Target</p>
                <p className="text-2xl font-bold">2200 kcal</p>
                <p className="text-xs text-muted-foreground font-medium pt-1">Stay consistent — your goal is in reach!</p>
            </div>
        </CardContent>
      </Card>
      
      {/* Feature Row */}
      <div className="grid grid-cols-4 gap-4">
        {coreFeatures.map((feature) => (
          <Link href={feature.href} key={feature.label}>
            <div className="flex flex-col items-center gap-2 p-2 rounded-2xl hover:bg-secondary transition-colors aspect-square justify-center">
              <div className="bg-primary/20 text-primary p-4 rounded-full">
                <feature.icon className="h-6 w-6" />
              </div>
              <p className="font-bold text-sm">{feature.label}</p>
              {feature.label === 'Budget' && <Badge variant="secondary" className="text-xs">₫150,000</Badge>}
            </div>
          </Link>
        ))}
      </div>

      {/* Food Suggestion Carousel */}
       <div>
         <Carousel opts={{ loop: true, align: 'center' }} className="w-full">
            <CarouselContent className="-ml-2">
                {suggestedFoods.map((food) => (
                <CarouselItem key={food.id} className="pl-4 basis-3/4">
                    <Card className="rounded-2xl overflow-hidden group">
                        <div className="relative h-48 w-full">
                             <Image src={food.image} alt={food.name} fill className="object-cover transition-transform group-hover:scale-105" data-ai-hint={food.imageHint}/>
                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                             <Badge variant="secondary" className="absolute top-2 left-2">{food.type} • {food.calories} kcal</Badge>
                        </div>
                        <div className="p-4 bg-card">
                            <h3 className="font-bold">{food.name}</h3>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                                <Button size="sm">Cook</Button>
                                <Button size="sm" variant="outline">Add</Button>
                            </div>
                        </div>
                    </Card>
                </CarouselItem>
                ))}
            </CarouselContent>
            </Carousel>
       </div>


      {/* Budget & Progress Section */}
      <div className="space-y-4">
        <Card>
            <CardContent className="p-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                    <p className="font-medium">Budget</p>
                    <p><span className="font-bold">₫80,000</span> of ₫150,000</p>
                </div>
                <Progress value={(80000 / 150000) * 100} />
            </CardContent>
        </Card>
         <Card>
            <CardContent className="p-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                    <p className="font-medium">Nutrition</p>
                    <p><span className="font-bold">1600</span> of 2200 kcal</p>
                </div>
                <Progress value={(1600 / 2200) * 100} />
            </CardContent>
        </Card>
      </div>

      {/* Qur’an & Hadith Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daily Guidance 🌙</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
            <p className="text-lg text-right font-arabic">إِنَّ اللَّهَ مَعَ الصَّابِرِينَ</p>
            <p className="text-sm">"Indeed, Allah is with the patient."</p>
            <p className="text-xs text-muted-foreground italic">Qur’an 2:153</p>
            <Badge variant="outline">Chosen for discipline and gratitude</Badge>
        </CardContent>
      </Card>
    </div>
  );
}
