"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ChefHat, Timer, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import TimerDialog from "@/components/cook/timer-dialog";

const recipeSteps = [
    {
      step: 1,
      instruction: "Heat the oil in a large pot or Dutch oven over medium heat. Add the curry paste and cook for 1 minute until fragrant.",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "cooking person",
      duration: 60,
    },
    {
      step: 2,
      instruction: "Add the sliced chicken and cook until lightly browned on all sides.",
      image: "https://images.unsplash.com/photo-1604467795092-a2a7c452c2c0?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "plated dish",
      duration: 300,
    },
    {
      step: 3,
      instruction: "Pour in the coconut milk, fish sauce, and sugar. Bring to a simmer.",
      image: "https://images.unsplash.com/photo-1559954059-3d7f5752a16c?q=80&w=2864&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "cooking person",
      duration: 180,
    },
    {
      step: 4,
      instruction: "Add the red bell pepper and green beans. Cook for 5-7 minutes, until vegetables are tender-crisp.",
      image: "https://images.unsplash.com/photo-1628219491620-8aaa860359b3?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "plated dish",
      duration: 420,
    },
    {
      step: 5,
      instruction: "Stir in the fresh basil leaves. Serve hot with rice. Bon appétit!",
      image: "https://images.unsplash.com/photo-1572449043416-55f2685c94cf?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "cooking person",
      duration: 30,
    },
];

export default function GuidedCookingPage({ params }: { params: { id: string } }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isTimerOpen, setIsTimerOpen] = useState(false);
  const [isFinishDialogOpen, setIsFinishDialogOpen] = useState(false);
  const currentStep = recipeSteps[currentStepIndex];
  const progress = ((currentStep.step) / recipeSteps.length) * 100;
  const router = useRouter();

  const isLastStep = currentStepIndex === recipeSteps.length - 1;

  const goToNextStep = () => {
    if (isLastStep) {
        setIsFinishDialogOpen(true);
    } else {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };
  
  const handleFinish = () => {
    // Logic to add meal to day
    console.log("Meal added to today's log!");
    setIsFinishDialogOpen(false);
    router.push('/dashboard');
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="p-4 flex items-center gap-4 border-b">
        <Link href={`/cook/${params.id}`}>
          <Button variant="ghost" size="icon">
            <X />
          </Button>
        </Link>
        <Progress value={progress} className="flex-1" />
        {currentStep.duration && (
            <Button variant="outline" size="icon" className="rounded-full" onClick={() => setIsTimerOpen(true)}>
              <Timer />
            </Button>
        )}
      </header>

      <main className="flex-1 flex flex-col justify-between">
        <div className="p-6 text-center">
            <p className="text-sm font-bold text-primary">Step {currentStep.step} of {recipeSteps.length}</p>
            <h1 className="text-2xl lg:text-3xl font-bold mt-2">{currentStep.instruction}</h1>
        </div>

        <div className="relative w-full aspect-square max-h-[50vh] mx-auto">
             <Image
                src={currentStep.image}
                alt={`Step ${currentStep.step}`}
                fill
                className="object-contain"
                data-ai-hint={currentStep.imageHint}
            />
        </div>
        
        <div className="p-4 mt-auto">
            <Button size="lg" onClick={goToNextStep} className="w-full h-14 rounded-full bg-primary text-black font-bold text-lg">
                {isLastStep ? 'Finish' : 'Next'}
                {!isLastStep && <ArrowRight className="ml-2 h-6 w-6"/>}
            </Button>
        </div>
      </main>
      
      <TimerDialog 
        isOpen={isTimerOpen} 
        onClose={() => setIsTimerOpen(false)} 
        duration={currentStep.duration}
      />
      
      <AlertDialog open={isFinishDialogOpen} onOpenChange={setIsFinishDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <div className="flex justify-center">
                    <ChefHat className="h-12 w-12 text-primary"/>
                </div>
                <AlertDialogTitle className="text-center">Congratulations!</AlertDialogTitle>
                <AlertDialogDescription className="text-center">
                    You've successfully completed this recipe. Would you like to add a serving to your meal log for today?
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
                <Button variant="outline" onClick={() => router.push('/dashboard')}>Don't Add</Button>
                <Button onClick={handleFinish}>Add to Today</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
