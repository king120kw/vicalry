"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const recipes = [
  {
    id: "1",
    title: "Spicy Thai Green Curry",
    cookTime: "30 min",
    calories: "550 kcal",
    image: "https://images.unsplash.com/photo-1572449043416-55f2685c94cf?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageHint: "plated dish",
    tags: ["Low Carb", "Spicy"]
  },
  {
    id: "2",
    title: "Mediterranean Quinoa Salad",
    cookTime: "20 min",
    calories: "400 kcal",
    image: "https://images.unsplash.com/photo-1536923485705-a3b354228e1c?q=80&w=2864&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageHint: "chicken quinoa",
    tags: ["Vegan", "Quick"]
  },
  {
    id: "3",
    title: "Classic Lentil Soup",
    cookTime: "45 min",
    calories: "300 kcal",
    image: "https://images.unsplash.com/photo-1605909388460-74ec8b204127?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageHint: "lentil soup",
    tags: ["Budget Friendly"]
  }
];

export default function CookPage() {
  const router = useRouter();

  return (
    <div className="space-y-6 p-4">
       <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold">
          Recipes
        </h1>
        <div className="w-10" />
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search for recipes..." className="pl-10 h-12 rounded-full bg-secondary border-0" />
      </div>

      <div className="grid gap-6">
        {recipes.map(recipe => {
          return (
            <Link href={`/cook/${recipe.id}`} key={recipe.id}>
              <Card className="overflow-hidden transition-shadow hover:shadow-lg rounded-2xl">
                <div className="relative h-40 w-full">
                    <Image
                        src={recipe.image}
                        alt={recipe.title}
                        fill
                        className="object-cover"
                        data-ai-hint={recipe.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute bottom-2 left-4 text-white">
                        <h3 className="font-bold text-lg">{recipe.title}</h3>
                        <p className="text-sm">{recipe.cookTime} • {recipe.calories}</p>
                    </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
