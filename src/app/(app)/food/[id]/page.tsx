"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

// Mock data, in a real app this would be fetched from an API
const foodData = {
    name: "Avocado Dish",
    grams: "100g",
    calories: "457 cal",
    protein: "22g",
    carbs: "18g",
    fat: "61g",
    imageUrl: "https://images.unsplash.com/photo-1542640244-b28a2c262c44?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Health body comes with good nutrition.",
    aiHint: "avocado dish"
}

export default function FoodDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();

  return (
    <div className="bg-secondary min-h-screen">
      <div className="relative h-64">
        <Image
          src={foodData.imageUrl}
          alt={foodData.name}
          fill
          className="object-cover"
          data-ai-hint={foodData.aiHint}
        />
        <div className="absolute inset-0 bg-black/20" />
        <Button variant="ghost" size="icon" className="absolute top-6 left-6 bg-white/80 rounded-full" onClick={() => router.back()}>
            <ArrowLeft />
        </Button>
      </div>
      <div className="p-6 -mt-8">
        <Card className="rounded-2xl">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-2xl font-bold">{foodData.name}</CardTitle>
                        <p className="text-muted-foreground">{foodData.grams}</p>
                    </div>
                    <p className="font-bold text-lg">{foodData.calories}</p>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-around text-center">
                    <div>
                        <p className="font-bold text-lg">{foodData.protein}</p>
                        <p className="text-muted-foreground">Protein</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">{foodData.carbs}</p>
                        <p className="text-muted-foreground">Carbs</p>
                    </div>
                     <div>
                        <p className="font-bold text-lg">{foodData.fat}</p>
                        <p className="text-muted-foreground">Fat</p>
                    </div>
                </div>

                <Card className="bg-primary/10 border-primary/20">
                    <CardContent className="p-4 flex items-center gap-4">
                        <Image src="https://picsum.photos/seed/avocado-icon/100" alt="avocado" width={40} height={40} />
                        <div>
                            <p className="font-semibold">{foodData.description}</p>
                            <p className="text-sm text-muted-foreground">Get good nutrition now!</p>
                        </div>
                        <ChevronRight className="ml-auto text-primary" />
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
