"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CircleUser, Bell, ChevronRight, Droplets, Flame, Footprints, Fish, Milk, Wheat, Apple } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import Link from "next/link";
import CalorieTracker from "@/components/dashboard/calorie-tracker";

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

const mealCategories = [
    { name: "Breakfast", icon: Wheat },
    { name: "Lunch", icon: Fish },
    { name: "Dinner", icon: Apple },
    { name: "Snacks", icon: Milk },
];

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/profile">
            <CircleUser className="h-10 w-10 text-muted-foreground" />
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="text-lg font-bold">Stefani Wong</h1>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </header>

      <CalorieTracker consumed={1250} goal={2200} />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Activity Status</CardTitle>
          <Button variant="secondary" size="sm">
            <Link href="/progress">
                <div className="flex items-center">
                    Details <ChevronRight className="h-4 w-4 ml-1" />
                </div>
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="w-full h-40">
                <BarChart accessibilityLayer data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                     <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar dataKey="kcal" fill="var(--color-kcal)" radius={4} />
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>

        <Card>
            <CardHeader>
                <CardTitle>Today's Meals</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                {mealCategories.map(cat => {
                    const Icon = cat.icon;
                    return (
                        <Card key={cat.name} className="bg-secondary">
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="p-2 bg-background rounded-full">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold">{cat.name}</p>
                                    <p className="text-sm text-muted-foreground">200 kcal</p>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </CardContent>
        </Card>
    </div>
  );
}
