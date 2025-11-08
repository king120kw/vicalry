"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig
} from "@/components/ui/chart"
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";


const calorieData = [
  { day: "Mon", kcal: 1800 },
  { day: "Tue", kcal: 2100 },
  { day: "Wed", kcal: 1950 },
  { day: "Thu", kcal: 2250 },
  { day: "Fri", kcal: 2000 },
  { day: "Sat", kcal: 2400 },
  { day: "Sun", kcal: 2150 },
]

const chartConfig: ChartConfig = {
  kcal: {
    label: "KCal",
    color: "hsl(var(--primary))",
  }
}

export default function ProgressPage() {
  const router = useRouter();
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold mx-auto">
          Progress
        </h1>
        <div className="w-10"/>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-center">
        <Card className="bg-primary/10 border-primary/0">
          <CardContent className="pt-6">
            <p className="text-3xl font-bold text-primary">10%</p>
            <p className="text-sm text-muted-foreground mt-1">Intake</p>
          </CardContent>
        </Card>
         <Card className="bg-accent/10 border-accent/0">
          <CardContent className="pt-6">
            <p className="text-3xl font-bold text-accent">199</p>
            <p className="text-sm text-muted-foreground mt-1">Kcal Burned</p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Calorie History</CardTitle>
          <CardDescription>Your calorie intake over the past week.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <LineChart accessibilityLayer data={calorieData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
              <YAxis domain={['dataMin - 200', 'dataMax + 200']} hide />
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Line dataKey="kcal" type="monotone" stroke="hsl(var(--primary))" strokeWidth={3} dot={{r: 5}} activeDot={{r: 7}} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
       <div className="grid grid-cols-2 gap-4">
         <Card>
          <CardHeader>
            <CardTitle className="text-lg">Heart Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">105 <span className="text-sm text-muted-foreground">bpm</span></p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sleep</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8<span className="text-sm text-muted-foreground">hr</span> 3<span className="text-sm text-muted-foreground">min</span></p>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}
