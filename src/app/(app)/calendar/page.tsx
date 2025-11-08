// Placeholder for Calendar page
"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

export default function CalendarPage() {
    const router = useRouter();
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
        <div className="flex flex-col items-center p-4">
             <h1 className="text-2xl font-bold mb-4">Calendar</h1>
            <Card>
                <CardContent className="p-2">
                    <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md"
                    />
                </CardContent>
            </Card>
            <p className="text-muted-foreground mt-4">This page is under construction.</p>
            <Button onClick={() => router.back()} className="mt-6">Go Back</Button>
        </div>
    )
}
