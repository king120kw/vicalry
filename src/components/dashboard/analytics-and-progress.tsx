"use client";

import { Pie, PieChart, Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts"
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
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';

const nutritionData = [
    { name: "Protein", value: 40, fill: "hsl(var(--chart-1))" },
    { name: "Carbs", value: 35, fill: "hsl(var(--chart-2))" },
    { name: "Fats", value: 25, fill: "hsl(var(--muted))" },
]

const nutritionConfig: ChartConfig = {
    value: {
        label: "Value",
    },
    Protein: {
        label: "Protein",
        color: "hsl(var(--chart-1))",
    },
    Carbs: {
        label: "Carbs",
        color: "hsl(var(--chart-2))",
    },
    Fats: {
        label: "Fats",
        color: "hsl(var(--muted))",
    },
}

export default function AnalyticsAndProgress() {
    const budgetRemaining = 150000;
    const budgetTotal = 200000;
    const budgetPercentage = (budgetRemaining / budgetTotal) * 100;

  return (
    <motion.div 
        className="grid md:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
    >
        <Card>
            <CardHeader>
                <CardTitle>Nutrition Analytics</CardTitle>
                <CardDescription>Your nutrition balance is 65% optimal today.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={nutritionConfig} className="mx-auto aspect-square h-48">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                        <Pie data={nutritionData} dataKey="value" nameKey="name" innerRadius="60%" />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Budget Progress</CardTitle>
                <CardDescription>
                    Remaining Budget: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(budgetRemaining)}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="w-full bg-muted rounded-full h-4">
                    <div 
                        className="bg-primary h-4 rounded-full" 
                        style={{ width: `${budgetPercentage}%`}}
                    />
                </div>
                 <Button className="w-full">View Full Report</Button>
            </CardContent>
        </Card>
    </motion.div>
  )
}
