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
import { ArrowLeft, User, TrendingUp, Dumbbell, Weight, Ruler, Flag, CookingPot } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Card, CardContent } from "@/components/ui/card";
import { AppLogo } from "@/components/icons";

const onboardingSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  gender: z.enum(["male", "female"]),
  goal: z.enum(["lose_weight", "gain_muscle", "maintain_weight"]),
  activityLevel: z.enum(["sedentary", "lightly_active", "moderately_active", "very_active"]),
  weight: z.coerce.number().min(30, "Weight must be a positive number"),
  height: z.coerce.number().min(100, "Height must be a positive number"),
  goalWeight: z.coerce.number().min(30, "Weight must be a positive number"),
  mealsPerDay: z.string(),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

const steps = [
  { id: "name", title: "What should we call you?", fields: ["name"], icon: User },
  { id: "gender", title: "Tell us about yourself", fields: ["gender"] },
  { id: "goal", title: "What's your primary goal?", fields: ["goal"], icon: TrendingUp },
  { id: "metrics", title: "Your starting metrics", fields: ["weight", "height"] },
  { id: "goalWeight", title: "What's your goal weight?", fields: ["goalWeight"], icon: Flag },
  { id: "activity", title: "Your activity level", fields: ["activityLevel"], icon: Dumbbell },
  { id: "meals", title: "How many meals a day?", fields: ["mealsPerDay"], icon: CookingPot },
];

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

const mealOptions = ["3", "4", "5"];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: "",
      gender: "male",
      goal: "lose_weight",
      activityLevel: "lightly_active",
      weight: 70,
      height: 175,
      goalWeight: 65,
      mealsPerDay: "3",
    },
  });

  const { register, handleSubmit, trigger, setValue, watch, formState: { errors } } = form;
  const watchedValues = watch();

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
  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="flex flex-col min-h-screen p-4 sm:p-6 bg-background text-foreground">
      <header className="flex items-center gap-4 py-4">
          {currentStep > 0 ? (
              <Button variant="ghost" size="icon" onClick={prevStep}>
                  <ArrowLeft />
              </Button>
          ) : <div className="w-10 h-10"></div>}
           <Progress value={progress} className="flex-1" />
           <AppLogo className="h-8 w-8 text-primary" />
      </header>

      <main className="flex-grow flex flex-col justify-center">
           <div className="text-center mb-8">
              {CurrentIcon && <CurrentIcon className="h-12 w-12 mx-auto text-primary mb-4" />}
              <h1 className="text-2xl sm:text-3xl font-headline font-bold">{steps[currentStep].title}</h1>
           </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <div className="max-w-md mx-auto w-full">
                  {steps[currentStep].id === 'name' && (
                     <div className="space-y-2">
                        <Input 
                          id="name" 
                          type="text" 
                          {...register("name")} 
                          className="h-14 text-lg text-center" 
                          placeholder="Your Name"
                        />
                        {errors.name && <p className="text-destructive text-sm text-center">{errors.name.message}</p>}
                     </div>
                  )}
                  {steps[currentStep].id === "gender" && (
                     <div className="flex justify-center gap-4 sm:gap-6">
                        <Card 
                            onClick={() => setValue("gender", "male")}
                            className={`w-32 h-32 sm:w-36 sm:h-36 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${watchedValues.gender === 'male' ? 'bg-primary/20 border-2 border-primary' : 'bg-muted'}`}
                        >
                            <span className="text-4xl">👨</span>
                            <span className="font-semibold">Male</span>
                        </Card>
                        <Card 
                            onClick={() => setValue("gender", "female")}
                             className={`w-32 h-32 sm:w-36 sm:h-36 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${watchedValues.gender === 'female' ? 'bg-primary/20 border-2 border-primary' : 'bg-muted'}`}
                        >
                            <span className="text-4xl">👩</span>
                            <span className="font-semibold">Female</span>
                        </Card>
                    </div>
                  )}
                  {steps[currentStep].id === "goal" && (
                     <ToggleGroup type="single" value={watchedValues.goal} onValueChange={(value: "lose_weight" | "gain_muscle" | "maintain_weight") => value && setValue("goal", value)} className="flex flex-col gap-4">
                      {goals.map(g => (
                           <ToggleGroupItem key={g.value} value={g.value} className="h-16 w-full text-lg font-semibold rounded-xl border-2 border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary">
                              {g.label}
                          </ToggleGroupItem>
                      ))}
                      </ToggleGroup>
                  )}
                  {steps[currentStep].id === "metrics" && (
                    <div className="space-y-6 text-center">
                        <div className="relative">
                            <Label htmlFor="weight" className="text-lg flex items-center justify-center gap-2 mb-2"><Weight/> Current weight</Label>
                            <Input id="weight" type="number" {...register("weight")} className="h-16 text-2xl text-center" />
                            <span className="absolute top-1/2 right-4 text-xl text-muted-foreground pt-3">kg</span>
                            {errors.weight && <p className="text-destructive text-sm text-center mt-1">{errors.weight.message}</p>}
                        </div>
                        <div className="relative">
                            <Label htmlFor="height" className="text-lg flex items-center justify-center gap-2 mb-2"><Ruler/> Your height</Label>
                            <Input id="height" type="number" {...register("height")} className="h-16 text-2xl text-center" />
                             <span className="absolute top-1/2 right-4 text-xl text-muted-foreground pt-3">cm</span>
                             {errors.height && <p className="text-destructive text-sm text-center mt-1">{errors.height.message}</p>}
                        </div>
                    </div>
                  )}
                  {steps[currentStep].id === "goalWeight" && (
                    <div className="space-y-6 text-center">
                       <div className="relative">
                            <Label htmlFor="goalWeight" className="text-lg flex items-center justify-center gap-2 mb-2"><Flag/> Goal weight</Label>
                            <Input id="goalWeight" type="number" {...register("goalWeight")} className="h-16 text-2xl text-center" />
                             <span className="absolute top-1/2 right-4 text-xl text-muted-foreground pt-3">kg</span>
                             {errors.goalWeight && <p className="text-destructive text-sm text-center mt-1">{errors.goalWeight.message}</p>}
                        </div>
                    </div>
                  )}
                  {steps[currentStep].id === "activity" && (
                     <ToggleGroup type="single" value={watchedValues.activityLevel} onValueChange={(value: "sedentary" | "lightly_active" | "moderately_active" | "very_active") => value && setValue("activityLevel", value)} className="flex flex-col gap-3">
                        {activityLevels.map(a => (
                            <ToggleGroupItem key={a.value} value={a.value} className="h-14 w-full text-base font-semibold rounded-xl border-2 border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary">
                                {a.label}
                            </ToggleGroupItem>
                        ))}
                     </ToggleGroup>
                  )}
                  {steps[currentStep].id === "meals" && (
                     <ToggleGroup type="single" value={watchedValues.mealsPerDay} onValueChange={(value) => value && setValue("mealsPerDay", value)} className="flex justify-center gap-3">
                        {mealOptions.map(num => (
                            <ToggleGroupItem key={num} value={num} className="h-20 w-20 text-2xl font-bold rounded-2xl border-2 border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary">
                                {num}
                            </ToggleGroupItem>
                        ))}
                     </ToggleGroup>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
      </main>

      <footer className="mt-auto pt-6">
          <Button onClick={nextStep} size="lg" className="w-full max-w-md mx-auto rounded-full text-lg h-14 font-bold">
              {currentStep === steps.length - 1 ? "Let's Go!" : "Continue"}
          </Button>
      </footer>
    </div>
  );
}
