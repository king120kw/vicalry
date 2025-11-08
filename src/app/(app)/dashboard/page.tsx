"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Bell, ChevronRight, Barcode, Camera, ChefHat, Search, Settings, ChevronLeft, Calendar } from "lucide-react";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { useUser } from "@/firebase";

const chartData = [
  { day: "Mon", kcal: 1800 },
  { day: "Tue", kcal: 1600 },
  { day: "Wed", kcal: 2000 },
  { day: "Thu", kcal: 1500 },
  { day: "Fri", kcal: 2100 },
  { day: "Sat", kcal: 1700 },
  { day: "Sun", kcal: 1900 },
];

const chartConfig = {
  kcal: {
    label: "Kcal",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const weekDates = [
  { day: 'Mon', date: 12 },
  { day: 'Tue', date: 13 },
  { day: 'Wed', date: 14 },
  { day: 'Thu', date: 15 },
  { day: 'Fri', date: 16 },
  { day: 'Sat', date: 17 },
  { day: 'Sun', date: 18 },
]


export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="space-y-6 p-4">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/profile">
             <Avatar className="h-12 w-12 border-2 border-primary">
                <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/1/100/100"} data-ai-hint="profile picture" />
                <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">Welcome Back!</p>
            <h1 className="text-lg font-bold font-headline">{user?.displayName || "User"}</h1>
          </div>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full">
                <Search className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
            </Button>
        </div>
      </header>

      <div className="relative text-center">
          <div className="relative inline-block">
             <svg className="h-64 w-64" viewBox="0 0 120 120">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(var(--accent))" />
                        <stop offset="100%" stopColor="hsl(var(--primary))" />
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(var(--secondary))" strokeWidth="12" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="url(#gradient)" strokeWidth="12" strokeDasharray="339.292" strokeDashoffset={339.292 * (1 - 1721/2213)} strokeLinecap="round" transform="rotate(-90 60 60)" />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Image src="https://picsum.photos/seed/avocado/100/100" alt="avocado" width={60} height={60} className="rounded-full absolute -top-2 -left-2" data-ai-hint="avocado" />
                <Image src="https://picsum.photos/seed/avocado2/100/100" alt="avocado" width={60} height={60} className="rounded-full absolute -bottom-4 -right-6" data-ai-hint="avocado fruit" />

                <span className="text-4xl font-bold">1721</span>
                <span className="text-sm text-muted-foreground">of 2213 Kcal</span>
             </div>
          </div>
          <div className="flex justify-around mt-4">
            <div>
                <p className="font-bold">70/90g</p>
                <p className="text-sm text-muted-foreground">Protein</p>
            </div>
             <div>
                <p className="font-bold">10/10g</p>
                <p className="text-sm text-muted-foreground">Fats</p>
            </div>
             <div>
                <p className="font-bold">99/90g</p>
                <p className="text-sm text-muted-foreground">Carbs</p>
            </div>
          </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-xl font-headline">Track your diet journey</CardTitle>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="w-full h-40 -ml-4">
                <ResponsiveContainer>
                    <LineChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="kcal" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </ChartContainer>
        </CardContent>
      </Card>
      
      <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon"><ChevronLeft /></Button>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary"/>
            <span className="font-bold">Aug 2024</span>
          </div>
          <Button variant="ghost" size="icon"><ChevronRight /></Button>
      </div>

       <div className="flex justify-between text-center">
            {weekDates.map(d => (
                <div key={d.day} className={`p-2 rounded-lg w-12 ${d.date === 15 ? 'bg-primary text-black' : ''}`}>
                    <p className="text-sm text-muted-foreground">{d.day}</p>
                    <p className="font-bold">{d.date}</p>
                </div>
            ))}
        </div>

        <div>
            <Card className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/20 p-3 rounded-full">
                        <Image src="https://picsum.photos/seed/breakfast/100" width={24} height={24} alt="breakfast" className="rounded-full" data-ai-hint="breakfast food" />
                    </div>
                    <div>
                        <p className="font-bold font-headline">Add Breakfast</p>
                        <p className="text-sm text-muted-foreground">Recommended 400-600 kcal</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="bg-primary/20 rounded-full text-primary">
                    <ChevronRight />
                </Button>
            </Card>
        </div>
         <div>
            <Card className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/20 p-3 rounded-full">
                        <Image src="https://picsum.photos/seed/lunch/100" width={24} height={24} alt="lunch" className="rounded-full" data-ai-hint="healthy lunch" />
                    </div>
                    <div>
                        <p className="font-bold font-headline">Add Lunch</p>
                        <p className="text-sm text-muted-foreground">Recommended 400-600 kcal</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="bg-primary/20 rounded-full text-primary">
                    <ChevronRight />
                </Button>
            </Card>
        </div>
    </div>
  );
}
