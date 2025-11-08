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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";

interface CalorieTargetCardProps {
    userName: string;
    avatarUrl: string;
    consumed: number;
    goal: number;
}

export default function CalorieTargetCard({ userName, avatarUrl, consumed, goal }: CalorieTargetCardProps) {
  const remaining = Math.max(0, goal - consumed);
  const percentage = Math.round((consumed / goal) * 100);

  const chartData = [
    { type: "consumed", value: consumed, fill: "hsl(var(--primary))" },
    { type: "remaining", value: remaining, fill: "hsl(var(--background))" },
  ]
  const chartConfig = {
    consumed: { label: "Consumed" },
    remaining: { label: "Remaining" },
  }

  return (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
    >
        <Card className="shadow-lg rounded-2xl bg-gradient-to-br from-primary/90 to-primary text-primary-foreground overflow-hidden">
        <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-4 border-background/20">
                    <AvatarImage src={avatarUrl} alt={userName} />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h2 className="text-lg font-bold">Hey {userName},</h2>
                    <p className="text-sm opacity-80">Your goal today is <span className="font-bold">{goal} kcal</span></p>
                    <p className="text-xs opacity-70">You’ve consumed {consumed} kcal, stay on track!</p>
                </div>
            </div>
            <div className="relative">
            <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-20"
            >
                <PieChart>
                <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="type"
                    innerRadius="75%"
                    strokeWidth={5}
                    startAngle={90}
                    endAngle={450}
                    cornerRadius={5}
                />
                </PieChart>
            </ChartContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-bold text-xl">{percentage}%</span>
            </div>
            </div>
        </CardContent>
        </Card>
    </motion.div>
  )
}
