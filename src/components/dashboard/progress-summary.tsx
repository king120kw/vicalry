import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface ProgressSummaryProps {
    title: string;
    value: number;
    goal: number;
    unit: string;
    icon: LucideIcon;
}

export default function ProgressSummary({ title, value, goal, unit, icon: Icon }: ProgressSummaryProps) {
    const percentage = (value / goal) * 100;

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value} <span className="text-sm font-normal text-muted-foreground">/ {goal} {unit}</span></div>
              <Progress value={percentage} className="mt-2 h-2" />
              <p className="text-xs text-muted-foreground mt-2">{Math.round(percentage)}% of your daily goal</p>
            </CardContent>
        </Card>
    );
}
