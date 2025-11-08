// Placeholder for Search page
"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SearchPage() {
    const router = useRouter();
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <h1 className="text-2xl font-bold">Search</h1>
            <p className="text-muted-foreground mt-2">This page is under construction.</p>
            <Button onClick={() => router.back()} className="mt-6">Go Back</Button>
        </div>
    )
}
