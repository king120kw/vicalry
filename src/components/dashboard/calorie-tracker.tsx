"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import {
  ChartContainer,
} from "@/components/ui/chart"
import { Button } from "../ui/button"
import { Plus } from "lucide-react"

interface CalorieTrackerProps {
    consumed: number;
    goal: number;
}

export default function CalorieTracker({ consumed, goal }: CalorieTrackerProps) {
  const remaining = Math.max(0, goal - consumed);

  const chartData = [
    { type: "consumed", value: consumed, fill: "hsl(var(--chart-1))" },
    { type: "remaining", value: remaining, fill: "hsl(var(--secondary))" },
  ]
  const chartConfig = {
    consumed: { label: "Consumed" },
    remaining: { label: "Remaining" },
  }

  return (
    <Card className="flex items-center p-4 bg-gradient-to-r from-orange-400 to-primary text-primary-foreground">
      <div className="flex-1">
        <p>Calories</p>
        <p className="text-2xl font-bold">{consumed} <span className="text-sm font-normal">kcal</span></p>
        <p className="text-sm opacity-80">left {remaining} kcal</p>
      </div>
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
              strokeWidth={2}
              startAngle={90}
              endAngle={450}
            />
          </PieChart>
        </ChartContainer>
      </div>
      <Button variant="ghost" size="icon" className="absolute right-6 bottom-[-20px] bg-white text-primary rounded-full w-12 h-12 shadow-lg">
        <Plus className="w-6 h-6" />
      </Button>
    </Card>
  )
}
