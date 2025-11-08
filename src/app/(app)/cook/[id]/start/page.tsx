"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Timer, X } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
      instruction: "Stir in the fresh basil leaves. Serve hot with rice.",
      image: "https://images.unsplash.com/photo-1572449043416-55f2685c94cf?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      imageHint: "cooking person",
      duration: 30,
    },
];

export default function GuidedCookingPage({ params }: { params: { id: string } }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = recipeSteps[currentStepIndex];
  const progress = ((currentStep.step) / recipeSteps.length) * 100;
  const { id } = params;

  const goToNextStep = () => {
    if (currentStepIndex < recipeSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="p-4 flex items-center gap-4 border-b">
        <Link href={`/cook/${id}`}>
          <Button variant="ghost" size="icon">
            <X />
          </Button>
        </Link>
        <Progress value={progress} className="flex-1" />
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full">
              <Timer />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
                <DialogTitle>Timer</DialogTitle>
            </DialogHeader>
            <div className="text-center text-6xl font-bold font-mono py-8">
                05:00
            </div>
             <div className="flex justify-center gap-4">
                <Button>Start</Button>
                <Button variant="outline">Reset</Button>
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <main className="flex-1 flex flex-col justify-between">
        <div className="p-6 text-center">
            <p className="text-sm text-muted-foreground">Step {currentStep.step} of {recipeSteps.length}</p>
            <h1 className="text-2xl font-bold mt-2">{currentStep.instruction}</h1>
        </div>

        <div className="relative w-full aspect-square">
             <Image
                src={currentStep.image}
                alt={`Step ${currentStep.step}`}
                fill
                className="object-cover"
                data-ai-hint={currentStep.imageHint}
            />
        </div>
        
        <div className="p-4 grid grid-cols-2 gap-4">
             <Button size="lg" variant="outline" onClick={goToPreviousStep} disabled={currentStepIndex === 0} className="h-12 rounded-full">
                <ArrowLeft className="mr-2 h-5 w-5"/>
                Back
            </Button>
            <Button size="lg" onClick={goToNextStep} disabled={currentStepIndex === recipeSteps.length - 1} className="h-12 rounded-full bg-primary text-black font-bold">
                Next
                <ArrowRight className="ml-2 h-5 w-5"/>
            </Button>
        </div>
      </main>
    </div>
  );
}
