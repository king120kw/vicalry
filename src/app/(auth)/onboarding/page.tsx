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
import { ArrowLeft } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
    { value: "lose_weight", label: "Lose Weight" },
    { value: "gain_muscle", label: "Gain Muscle" },
    { value: "maintain_weight", label: "Maintain Weight" },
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
      goal: "lose_weight",
      activityLevel: "lightly_active",
      weight: 70,
      height: 175,
      goalWeight: 65,
    },
  });

  const { register, handleSubmit, trigger, setValue, watch } = form;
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
    // In a real app, save this data to the backend
    router.push("/dashboard");
  };

  const progress = ((currentStep + 1) / (steps.length)) * 100;

  return (
    <div className="flex flex-col h-screen p-6 bg-background text-foreground">
        <div className="flex items-center gap-4 pt-4">
            {currentStep > 0 ? (
                <Button variant="ghost" size="icon" onClick={prevStep}>
                    <ArrowLeft />
                </Button>
            ) : <div className="w-10 h-10"></div>}
             <Progress value={progress} className="flex-1" />
        </div>

        <div className="flex-grow flex flex-col justify-center">
             <h1 className="text-3xl font-headline font-bold text-center my-8">{steps[currentStep].title}</h1>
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
                     <div className="flex justify-center gap-6">
                        <div 
                            onClick={() => setValue("gender", "male")}
                            className={`w-36 h-36 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${watchedGender === 'male' ? 'bg-primary/20 border-2 border-primary' : 'bg-muted'}`}
                        >
                            <span className="text-4xl">👨</span>
                            <span className="font-semibold">Male</span>
                        </div>
                        <div 
                            onClick={() => setValue("gender", "female")}
                            className={`w-36 h-36 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${watchedGender === 'female' ? 'bg-primary/20 border-2 border-primary' : 'bg-muted'}`}
                        >
                            <span className="text-4xl">👩</span>
                            <span className="font-semibold">Female</span>
                        </div>
                    </div>
                  )}
                  {currentStep === 1 && (
                     <div className="grid grid-cols-1 gap-4">
                        <ToggleGroup type="single" value={watchedGoal} onValueChange={(value: "lose_weight" | "gain_muscle" | "maintain_weight") => value && setValue("goal", value)} className="flex flex-col gap-4">
                        {goals.map(g => (
                             <ToggleGroupItem key={g.value} value={g.value} className="h-16 w-full justify-center p-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary text-lg font-semibold rounded-xl border-2 border-transparent">
                                {g.label}
                            </ToggleGroupItem>
                        ))}
                        </ToggleGroup>
                    </div>
                  )}
                   {currentStep === 2 && (
                    <div className="space-y-6 text-center">
                        <div className="relative">
                            <Label htmlFor="weight" className="text-lg">What's your current weight?</Label>
                            <Input id="weight" type="number" {...register("weight")} className="h-16 text-2xl text-center mt-2" />
                            <span className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground pt-3">kg</span>
                        </div>
                        <div className="relative">
                            <Label htmlFor="height" className="text-lg">And your height?</Label>
                            <Input id="height" type="number" {...register("height")} className="h-16 text-2xl text-center mt-2" />
                             <span className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground pt-3">cm</span>
                        </div>
                    </div>
                  )}
                   {currentStep === 3 && (
                    <div className="space-y-6 text-center">
                       <div className="relative">
                            <Label htmlFor="goalWeight" className="text-lg">And your goal weight?</Label>
                            <Input id="goalWeight" type="number" {...register("goalWeight")} className="h-16 text-2xl text-center mt-2" />
                             <span className="absolute top-1/2 -translate-y-1/2 right-6 text-xl text-muted-foreground pt-3">kg</span>
                        </div>
                    </div>
                  )}
                  {currentStep === 4 && (
                     <div className="grid grid-cols-1 gap-4">
                        <ToggleGroup type="single" value={watchedActivity} onValueChange={(value: "sedentary" | "lightly_active" | "moderately_active" | "very_active") => value && setValue("activityLevel", value)} className="flex flex-col gap-4">
                            {activityLevels.map(a => (
                                <ToggleGroupItem key={a.value} value={a.value} className="h-16 w-full justify-center p-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary text-lg font-semibold rounded-xl border-2 border-transparent">
                                    {a.label}
                                </ToggleGroupItem>
                            ))}
                        </ToggleGroup>
                     </div>
                  )}
                </motion.div>
              </AnimatePresence>
        </div>

        <div className="mt-auto pb-4">
            <Button onClick={nextStep} size="lg" className="w-full rounded-full text-lg h-14 bg-primary text-primary-foreground font-bold hover:bg-primary/90">
                {currentStep === steps.length - 1 ? "Finish" : "Continue"}
            </Button>
        </div>
    </div>
  );
}
