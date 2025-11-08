'use client';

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
  Settings,
  ArrowRight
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { motion } from 'framer-motion';
import CalorieTargetCard from '@/components/dashboard/calorie-target-card';
import FeatureShortcuts from '@/components/dashboard/feature-shortcuts';
import AnalyticsAndProgress from '@/components/dashboard/analytics-and-progress';
import { AppLogo } from '@/components/icons';


const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function DashboardPage() {
  const { user } = useUser();
  const [greeting, setGreeting] = useState('');
  const today = new Date();
  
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
    <div className="space-y-6 p-4 pb-24">
      {/* Header Section */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
         <div className="flex items-center gap-2">
            <AppLogo className="h-8 w-8" />
            <Link href="/profile">
              <Avatar className="h-10 w-10 border-2 border-primary">
                <AvatarImage
                    src={user?.photoURL || "https://i.imgur.com/2nL6aJ3.jpeg"}
                    alt={user?.displayName || "User"}
                    data-ai-hint="profile picture"
                />
                <AvatarFallback>
                    {user?.displayName?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
            </Link>
             <div className='ml-2'>
                <p className='text-sm text-muted-foreground'>Assalamu Alaikum,</p>
                <h1 className="font-bold">{user?.displayName?.split(' ')[0] || 'Najib'} 👋</h1>
             </div>
         </div>
         <Link href="/settings">
            <Button variant="ghost" size="icon">
                <Settings className="h-6 w-6" />
            </Button>
         </Link>
      </motion.header>

      {/* Dynamic Message Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-3 flex items-center gap-4">
                <BookOpen className="h-5 w-5 text-primary flex-shrink-0"/>
                <div className='flex-grow'>
                    <p className="font-semibold text-sm">"Allah loves those who are patient." (Qur’an 3:146)</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ArrowRight className="h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
      </motion.div>

      {/* Calorie Target Card */}
      <CalorieTargetCard 
        userName={user?.displayName?.split(' ')[0] || 'Najib'} 
        avatarUrl={user?.photoURL || "https://i.imgur.com/2nL6aJ3.jpeg"}
        goal={2200}
        consumed={850}
      />

      {/* Feature Shortcut Row */}
      <FeatureShortcuts />
      
      {/* Calendar Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Card>
            <CardHeader>
                <CardTitle>This Week's Progress</CardTitle>
            </CardHeader>
            <CardContent className='flex justify-between items-center text-center'>
                {weekDays.map((day, index) => {
                    const dayDate = new Date(today);
                    dayDate.setDate(today.getDate() - today.getDay() + 1 + index);
                    const isCurrentDay = dayDate.getDate() === today.getDate();
                    const isMissed = index < 2; // Mocking missed days

                    return (
                        <div key={day} className={`flex flex-col items-center gap-2 ${isMissed ? 'opacity-50' : ''}`}>
                            <p className='text-xs font-medium text-muted-foreground'>{day}</p>
                            <div className={`relative w-10 h-10 flex items-center justify-center rounded-full font-bold
                                ${isCurrentDay ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                {dayDate.getDate()}
                                <div className="absolute inset-0 rounded-full border-2 border-primary" style={{ clipPath: `inset(0 ${isCurrentDay ? 0 : (100 - (90 - index * 10))}% 0 0)` }}></div>
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
      </motion.div>

      {/* Analytics & Progress Section */}
      <AnalyticsAndProgress />

    </div>
  );
}
