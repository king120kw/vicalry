"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const onboardingSchema = z.object({
  gender: z.enum(["male", "female"]),
  goal: z.enum(["lose_weight", "gain_muscle", "maintain_weight"]),
  activityLevel: z.enum(["sedentary", "lightly_active", "moderately_active", "very_active"]),
  weight: z.coerce.number().min(30, "Weight must be a positive number"),
  height: z.coerce.number().min(100, "Height must be a positive number"),
  goalWeight: z.coerce.number().min(30, "Weight must be a positive number"),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

const goals = [
    { value: "lose_weight", label: "Lose Weight", image: "https://images.unsplash.com/photo-1522844990618-4959c0f065a2?w=500" },
    { value: "gain_muscle", label: "Gain Muscle", image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500" },
    { value: "maintain_weight", label: "Maintain Weight", image: "https://images.unsplash.com/photo-1579268393962-d65c799dc56d?w=500" },
];

const activityLevels = [
    { value: "sedentary", label: "Sedentary" },
    { value: "lightly_active", label: "Lightly Active" },
    { value: "moderately_active", label: "Moderately Active" },
    { value: "very_active", label: "Very Active" },
];


const steps = [
  { id: "gender", title: "Tell us about yourself!", fields: ["gender"] },
  { id: "goal", title: "What is your goal?", fields: ["goal"] },
  { id: "metrics", title: "Your starting metrics", fields: ["weight", "height"] },
  { id: "goalWeight", title: "What's your goal weight?", fields: ["goalWeight"] },
  { id: "activity", title: "Your regular activity level", fields: ["activityLevel"] },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      gender: "male",
      weight: 70,
      height: 175,
      goalWeight: 65,
    },
  });

  const { register, handleSubmit, trigger, getValues, setValue, watch } = form;
  const watchedGender = watch("gender");
  const watchedGoal = watch("goal");
  const watchedActivity = watch("activityLevel");

  type FieldName = keyof OnboardingFormValues;

  const nextStep = async () => {
    const fields = steps[currentStep].fields as FieldName[];
    const output = await trigger(fields, { shouldFocus: true });
    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    } else {
        await handleSubmit(onSubmit)();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  const onSubmit: SubmitHandler<OnboardingFormValues> = (data) => {
    console.log("Onboarding data:", data);
    router.push("/dashboard");
  };

  const progress = ((currentStep + 1) / (steps.length)) * 100;

  return (
    <div className="flex flex-col h-screen p-6 bg-background text-foreground">
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={prevStep} disabled={currentStep === 0}>
                <ArrowLeft />
            </Button>
             <Progress value={progress} className="flex-1" />
        </div>

        <div className="flex-grow flex flex-col justify-center">
             <h1 className="text-3xl font-bold text-center my-8">{steps[currentStep].title}</h1>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -300, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow"
                >
                  {currentStep === 0 && (
                     <div className="flex justify-center gap-4">
                        <ToggleGroup type="single" value={watchedGender} onValueChange={(value: "male" | "female") => setValue("gender", value)} className="gap-4">
                            <ToggleGroupItem value="male" aria-label="Toggle male" className="h-32 w-32 flex-col gap-2 data-[state=on]:bg-primary/20 data-[state=on]:border-primary">
                                <span>👨</span> Male
                            </ToggleGroupItem>
                            <ToggleGroupItem value="female" aria-label="Toggle female" className="h-32 w-32 flex-col gap-2 data-[state=on]:bg-primary/20 data-[state=on]:border-primary">
                                <span>👩</span> Female
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>
                  )}
                  {currentStep === 1 && (
                     <div className="grid grid-cols-1 gap-4">
                        <ToggleGroup type="single" value={watchedGoal} onValueChange={(value: "lose_weight" | "gain_muscle" | "maintain_weight") => setValue("goal", value)} className="flex flex-col gap-4">
                        {goals.map(g => (
                             <ToggleGroupItem key={g.value} value={g.value} className="h-auto w-full justify-start p-4 data-[state=on]:bg-primary/20 data-[state=on]:border-primary">
                                <Image src={g.image} alt={g.label} width={40} height={40} className="rounded-full mr-4" />
                                {g.label}
                            </ToggleGroupItem>
                        ))}
                        </ToggleGroup>
                    </div>
                  )}
                   {currentStep === 2 && (
                    <div className="space-y-6 text-center">
                        <div className="relative">
                            <Input id="weight" type="number" {...register("weight")} className="h-16 text-2xl text-center" />
                            <label htmlFor="weight" className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground">kg</label>
                        </div>
                        <div className="relative">
                            <Input id="height" type="number" {...register("height")} className="h-16 text-2xl text-center" />
                             <label htmlFor="height" className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground">cm</label>
                        </div>
                    </div>
                  )}
                   {currentStep === 3 && (
                    <div className="space-y-6 text-center">
                       <div className="relative">
                            <Input id="goalWeight" type="number" {...register("goalWeight")} className="h-16 text-2xl text-center" />
                             <label htmlFor="goalWeight" className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground">kg</label>
                        </div>
                    </div>
                  )}
                  {currentStep === 4 && (
                     <div className="grid grid-cols-1 gap-4">
                        <ToggleGroup type="single" value={watchedActivity} onValueChange={(value: "sedentary" | "lightly_active" | "moderately_active" | "very_active") => setValue("activityLevel", value)} className="flex flex-col gap-4">
                            {activityLevels.map(a => (
                                <ToggleGroupItem key={a.value} value={a.value} className="h-auto w-full justify-start p-4 data-[state=on]:bg-primary/20 data-[state=on]:border-primary">
                                    {a.label}
                                </ToggleGroupItem>
                            ))}
                        </ToggleGroup>
                     </div>
                  )}
                </motion.div>
              </AnimatePresence>
        </div>

        <div className="mt-auto">
            <Button onClick={nextStep} size="lg" className="w-full rounded-full text-lg h-14 bg-gradient-to-r from-primary to-orange-400 text-white font-bold">
              Continue
            </Button>
        </div>
    </div>
  );
}
