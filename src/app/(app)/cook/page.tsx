import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const recipes = [
  {
    id: "1",
    title: "Spicy Thai Green Curry",
    cookTime: "30 min",
    calories: "550 kcal",
    imageHint: "plated dish",
    tags: ["Low Carb", "Spicy"]
  },
  {
    id: "2",
    title: "Mediterranean Quinoa Salad",
    cookTime: "20 min",
    calories: "400 kcal",
    imageHint: "chicken quinoa",
    tags: ["Vegan", "Quick"]
  },
  {
    id: "3",
    title: "Classic Lentil Soup",
    cookTime: "45 min",
    calories: "300 kcal",
    imageHint: "lentil soup",
    tags: ["Budget Friendly"]
  }
];

export default function CookPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-headline font-bold">Find a Recipe</h1>
        <p className="text-muted-foreground">What do you want to cook today?</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search for recipes..." className="pl-10 h-12" />
      </div>

      <div className="grid gap-6">
        {recipes.map(recipe => {
          const image = PlaceHolderImages.find(p => p.imageHint === recipe.imageHint);
          return (
            <Link href={`/cook/${recipe.id}`} key={recipe.id}>
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="flex">
                  {image && (
                    <div className="w-1/3">
                      <Image
                        src={image.imageUrl}
                        alt={recipe.title}
                        width={200}
                        height={200}
                        className="object-cover h-full w-full"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <div className="w-2/3">
                    <CardHeader>
                      <CardTitle>{recipe.title}</CardTitle>
                      <CardDescription>{recipe.cookTime} • {recipe.calories}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {recipe.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                      </div>
                    </CardContent>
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
