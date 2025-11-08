import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const mealSuggestionsData = [
    {
        id: "1",
        title: "Grilled Salmon Salad",
        category: "Lunch",
        calories: 450,
        imageHint: "grilled salmon",
    },
    {
        id: "2",
        title: "Chicken & Quinoa Bowl",
        category: "Dinner",
        calories: 550,
        imageHint: "chicken quinoa",
    },
    {
        id: "3",
        title: "Avocado Toast & Egg",
        category: "Breakfast",
        calories: 350,
        imageHint: "avocado toast",
    },
    {
        id: "4",
        title: "Hearty Lentil Soup",
        category: "Lunch",
        calories: 300,
        imageHint: "lentil soup",
    },
     {
        id: "5",
        title: "Berry Blast Smoothie",
        category: "Breakfast",
        calories: 250,
        imageHint: "berry smoothie",
    },
];


export default function MealSuggestions() {
  return (
    <Card className="xl:col-span-1 h-full flex flex-col">
        <CardHeader>
            <CardTitle className="font-headline">Meal Ideas for You</CardTitle>
            <CardDescription>Personalized suggestions for your next meal.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
            <Carousel className="w-full max-w-xs sm:max-w-sm">
                <CarouselContent>
                    {mealSuggestionsData.map((meal) => {
                        const image = PlaceHolderImages.find(p => p.imageHint === meal.imageHint);
                        return (
                        <CarouselItem key={meal.id}>
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex flex-col items-center justify-center p-0 relative">
                                        {image && (
                                             <Image
                                                src={image.imageUrl}
                                                alt={meal.title}
                                                width={600}
                                                height={400}
                                                className="rounded-t-lg aspect-[3/2] object-cover"
                                                data-ai-hint={image.imageHint}
                                            />
                                        )}
                                        <div className="p-4 w-full">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <Badge variant="outline" className="mb-2">{meal.category}</Badge>
                                                    <h3 className="font-semibold text-lg">{meal.title}</h3>
                                                    <p className="text-sm text-muted-foreground">{meal.calories} kcal</p>
                                                </div>
                                                <Link href={`/food/${meal.id}`} className="mt-2">
                                                    <ArrowRight className="h-5 w-5 text-primary hover:translate-x-1 transition-transform" />
                                                    <span className="sr-only">View details for {meal.title}</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    )})}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </CardContent>
    </Card>
  );
}
