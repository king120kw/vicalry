"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Bell, ChevronRight, Barcode, Camera, FileSearch, ChefHat } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import Link from "next/link";
import CalorieTracker from "@/components/dashboard/calorie-tracker";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import MealSuggestions from "@/components/dashboard/meal-suggestions";
import DailyVerse from "@/components/dashboard/daily-verse";

const chartData = [
  { day: "Mon", kcal: 800 },
  { day: "Tue", kcal: 1200 },
  { day: "Wed", kcal: 900 },
  { day: "Thu", kcal: 1500 },
  { day: "Fri", kcal: 1300 },
  { day: "Sat", kcal: 1800 },
  { day: "Sun", kcal: 1600 },
];
const chartConfig = {
  kcal: {
    label: "Kcal",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const actionItems = [
    { href: "/scan-food", icon: Camera, label: "Camera" },
    { href: "/scan-product", icon: Barcode, label: "Barcode" },
    { href: "/cook", icon: ChefHat, label: "Cook" },
    { href: "/food-analysis", icon: FileSearch, label: "Analyzer" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/profile">
             <Avatar>
                <AvatarImage src="https://picsum.photos/seed/1/100/100" data-ai-hint="profile picture" />
                <AvatarFallback>AW</AvatarFallback>
            </Avatar>
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="text-lg font-bold font-headline">Aisha Wong</h1>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-6 w-6" />
        </Button>
      </header>

      <CalorieTracker consumed={1250} goal={2200} />
      
      <div className="grid grid-cols-4 gap-4 text-center">
        {actionItems.map(item => (
            <Link href={item.href} key={item.label}>
                <div className="p-4 bg-card rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                    <item.icon className="h-8 w-8 text-primary mx-auto" />
                    <p className="mt-2 text-sm font-semibold">{item.label}</p>
                </div>
            </Link>
        ))}
      </div>


      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="font-headline text-xl">Weekly Report</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/progress">
                <div className="flex items-center text-sm text-primary">
                    Details <ChevronRight className="h-4 w-4 ml-1" />
                </div>
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="w-full h-40">
                <BarChart accessibilityLayer data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                     <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" hideLabel />}
                    />
                    <Bar dataKey="kcal" fill="var(--color-kcal)" radius={[8, 8, 8, 8]} />
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <MealSuggestions />
        <DailyVerse />
      </div>
    </div>
  );
}
