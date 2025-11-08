"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Flame } from "lucide-react";
import { useRouter } from "next/navigation";

const recipe = {
  id: "1",
  title: "Spicy Thai Green Curry",
  description: "A fragrant and flavorful Thai green curry that's surprisingly easy to make at home. Packed with fresh vegetables and a creamy coconut base.",
  cookTime: "30 min",
  calories: 550,
  servings: 4,
  image: "https://images.unsplash.com/photo-1572449043416-55f2685c94cf?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  imageHint: "plated dish",
  ingredients: [
    { quantity: "1 tbsp", name: "Green curry paste" },
    { quantity: "400ml", name: "Coconut milk" },
    { quantity: "500g", name: "Chicken breast, sliced" },
    { quantity: "1", name: "Red bell pepper, sliced" },
    { quantity: "100g", name: "Green beans, trimmed" },
    { quantity: "1 tbsp", name: "Fish sauce" },
    { quantity: "1 tsp", name: "Sugar" },
    { quantity: " handful", name: "Fresh basil leaves" },
  ],
  nutrition: {
    carbs: "15g",
    protein: "40g",
    fat: "35g"
  }
};


export default function RecipeDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();

  return (
    <div className="space-y-6 pb-24">
      <div className="relative h-64 w-full">
            <Image
                src={recipe.image}
                alt={recipe.title}
                fill
                className="object-cover"
                data-ai-hint={recipe.imageHint}
            />
         <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
         <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-10 bg-background/50 backdrop-blur-sm rounded-full" onClick={() => router.back()}>
            <ArrowLeft />
         </Button>
      </div>

       <div className="p-4 -mt-16 space-y-4">
        <Card className="relative z-10 shadow-xl rounded-2xl">
          <CardHeader>
            <CardTitle className="text-3xl">{recipe.title}</CardTitle>
            <CardDescription>{recipe.description}</CardDescription>
            <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>{recipe.cookTime}</span>
                </div>
                 <div className="flex items-center gap-2 text-muted-foreground">
                    <Flame className="h-5 w-5 text-primary" />
                    <span>{recipe.calories} kcal</span>
                </div>
            </div>
          </CardHeader>
        </Card>

        <Card className="rounded-2xl">
            <CardHeader>
                <CardTitle>Ingredients</CardTitle>
                <CardDescription>For {recipe.servings} servings</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2">
                    {recipe.ingredients.map(ing => (
                        <li key={ing.name} className="flex gap-4">
                           <span className="font-bold w-20 text-right">{ing.quantity}</span>
                           <span>{ing.name}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>

         <Card className="rounded-2xl">
            <CardHeader>
                <CardTitle>Nutrition per Serving</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-around text-center">
                <div>
                    <p className="text-2xl font-bold">{recipe.nutrition.carbs}</p>
                    <p className="text-muted-foreground">Carbs</p>
                </div>
                 <div>
                    <p className="text-2xl font-bold">{recipe.nutrition.protein}</p>
                    <p className="text-muted-foreground">Protein</p>
                </div>
                 <div>
                    <p className="text-2xl font-bold">{recipe.nutrition.fat}</p>
                    <p className="text-muted-foreground">Fat</p>
                </div>
            </CardContent>
        </Card>
       </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <Button asChild size="lg" className="w-full h-12 rounded-full bg-primary text-black font-bold">
          <Link href={`/cook/${params.id}/start`}>Start Cooking</Link>
        </Button>
      </div>
    </div>
  );
}
