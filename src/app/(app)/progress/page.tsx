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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const calorieData = [
  { day: "Mon", goal: 2200, consumed: 1800 },
  { day: "Tue", goal: 2200, consumed: 2100 },
  { day: "Wed", goal: 2200, consumed: 1950 },
  { day: "Thu", goal: 2200, consumed: 2250 },
  { day: "Fri", goal: 2200, consumed: 2000 },
  { day: "Sat", goal: 2200, consumed: 2400 },
  { day: "Sun", goal: 2200, consumed: 2150 },
]

const waterData = [
  { day: "Mon", goal: 8, consumed: 6 },
  { day: "Tue", goal: 8, consumed: 8 },
  { day: "Wed", goal: 8, consumed: 7 },
  { day: "Thu", goal: 8, consumed: 9 },
  { day: "Fri", goal: 8, consumed: 8 },
  { day: "Sat", goal: 8, consumed: 10 },
  { day: "Sun", goal: 8, consumed: 7 },
]

const activityData = [
  { day: "Mon", goal: 30, completed: 25 },
  { day: "Tue", goal: 30, completed: 45 },
  { day: "Wed", goal: 30, completed: 30 },
  { day: "Thu", goal: 30, completed: 35 },
  { day: "Fri", goal: 30, completed: 20 },
  { day: "Sat", goal: 30, completed: 60 },
  { day: "Sun", goal: 30, completed: 30 },
]

const weightData = [
  { date: "Week 1", weight: 75.5 },
  { date: "Week 2", weight: 75.1 },
  { date: "Week 3", weight: 74.8 },
  { date: "Week 4", weight: 74.5 },
  { date: "Week 5", weight: 74.2 },
  { date: "Week 6", weight: 74.0 },
]

const chartConfig: ChartConfig = {
  consumed: {
    label: "Consumed",
    color: "hsl(var(--chart-1))",
  },
  goal: {
    label: "Goal",
    color: "hsl(var(--muted))",
  },
  completed: {
    label: "Completed",
    color: "hsl(var(--chart-1))",
  },
   weight: {
    label: "Weight (kg)",
    color: "hsl(var(--chart-1))",
  },
}

export default function ProgressPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Your Progress</h1>
      </div>
      <Tabs defaultValue="calories" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="calories">Calories</TabsTrigger>
          <TabsTrigger value="water">Water</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="weight">Weight</TabsTrigger>
        </TabsList>
        
        <TabsContent value="calories">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Calorie Intake</CardTitle>
              <CardDescription>Consumed vs. Goal (kcal)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <BarChart accessibilityLayer data={calorieData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="goal" fill="var(--color-goal)" radius={4} />
                  <Bar dataKey="consumed" fill="var(--color-consumed)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="water">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Water Intake</CardTitle>
              <CardDescription>Glasses consumed vs. Goal</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <BarChart accessibilityLayer data={waterData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="goal" fill="var(--color-goal)" radius={4} />
                  <Bar dataKey="consumed" fill="var(--color-consumed)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

         <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Minutes completed vs. Goal</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <BarChart accessibilityLayer data={activityData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="goal" fill="var(--color-goal)" radius={4} />
                  <Bar dataKey="completed" fill="var(--color-consumed)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weight">
          <Card>
            <CardHeader>
              <CardTitle>Weight Fluctuation</CardTitle>
              <CardDescription>Your weight trend over the past weeks (kg)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <LineChart accessibilityLayer data={weightData} margin={{ left: 12, right: 12 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis domain={['dataMin - 1', 'dataMax + 1']} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                  <Line dataKey="weight" type="monotone" stroke="var(--color-weight)" strokeWidth={2} dot={true} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
