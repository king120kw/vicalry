"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  ChartContainer,
} from "@/components/ui/chart"
import { TrendingUp } from "lucide-react"

interface CalorieTrackerProps {
    consumed: number;
    goal: number;
}

export default function CalorieTracker({ consumed, goal }: CalorieTrackerProps) {
  const remaining = Math.max(0, goal - consumed);
  const percentage = Math.round((consumed / goal) * 100);

  const chartData = [
    { type: "consumed", value: consumed, fill: "hsl(var(--accent))" },
    { type: "remaining", value: remaining, fill: "hsl(var(--primary))" },
  ]
  const chartConfig = {
    consumed: { label: "Consumed" },
    remaining: { label: "Remaining" },
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="flex items-center p-4">
        <div className="relative">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-24"
          >
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="type"
                innerRadius="70%"
                strokeWidth={5}
                startAngle={90}
                endAngle={450}
                cornerRadius={5}
              />
            </PieChart>
          </ChartContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-bold text-2xl text-primary">{consumed}</span>
              <span className="text-xs text-muted-foreground">Kcal</span>
          </div>
        </div>
        <div className="flex-1 ml-4">
          <p className="text-muted-foreground">Today's Target</p>
          <p className="text-2xl font-bold font-headline">{goal} Kcal</p>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm pt-0 pb-4 text-center">
        <div className="flex items-center gap-2 font-medium leading-none">
          You've completed {percentage}% of your daily goal!
          <TrendingUp className="h-4 w-4 text-primary" />
        </div>
      </CardFooter>
    </Card>
  )
}
