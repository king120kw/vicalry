"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Label, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface CalorieTrackerProps {
    consumed: number;
    goal: number;
}

export default function CalorieTracker({ consumed, goal }: CalorieTrackerProps) {
  const remaining = Math.max(0, goal - consumed);
  const percentage = Math.round((consumed / goal) * 100);

  const chartData = [
    { type: "consumed", value: consumed, fill: "hsl(var(--chart-1))" },
    { type: "remaining", value: remaining, fill: "hsl(var(--muted))" },
  ]

  const chartConfig = {
    consumed: {
      label: "Consumed",
    },
    remaining: {
      label: "Remaining",
    },
  }

  return (
    <Card className="flex flex-col lg:col-span-2 shadow-lg">
      <CardHeader className="items-center pb-0">
        <CardTitle className="font-headline">Calorie Intake</CardTitle>
        <CardDescription>Today&apos;s Progress</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="type"
              innerRadius="60%"
              strokeWidth={5}
              startAngle={90}
              endAngle={450}
              cornerRadius={8}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <>
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-foreground text-3xl font-bold"
                        >
                          {consumed.toLocaleString()}
                        </text>
                        <text
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-muted-foreground text-sm"
                        >
                          kcal
                        </text>
                      </>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm pt-4">
        <div className="flex items-center gap-2 font-medium leading-none">
          {percentage}% of your daily goal
          <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          You have {remaining.toLocaleString()} kcal remaining.
        </div>
      </CardFooter>
    </Card>
  )
}
