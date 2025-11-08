"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight } from "lucide-react";

const onboardingSchema = z.object({
  gender: z.enum(["male", "female", "other"]),
  age: z.coerce.number().min(13, "Must be at least 13 years old"),
  weight: z.coerce.number().min(30, "Weight must be a positive number"),
  height: z.coerce.number().min(100, "Height must be a positive number"),
  goals: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one goal.",
  }),
  activityLevel: z.string().nonempty("Please select your activity level"),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

const goalsList = [
  { id: "lose_weight", label: "Lose Weight" },
  { id: "gain_muscle", label: "Gain Muscle" },
  { id: "maintain_weight", label: "Maintain Weight" },
  { id: "improve_diet", label: "Improve Diet Quality" },
  { id: "increase_energy", label: "Increase Energy Levels" },
];

const steps = [
  { id: "gender", title: "About You", fields: ["gender"] },
  { id: "metrics", title: "Your Metrics", fields: ["age", "weight", "height"] },
  { id: "goals", title: "Your Goals", fields: ["goals"] },
  { id: "activity", title: "Activity Level", fields: ["activityLevel"] },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      gender: "male",
      age: 25,
      weight: 70,
      height: 175,
      goals: ["improve_diet"],
      activityLevel: "sedentary",
    },
  });

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = form;

  type FieldName = keyof OnboardingFormValues;

  const nextStep = async () => {
    const fields = steps[currentStep].fields as FieldName[];
    const output = await trigger(fields, { shouldFocus: true });
    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  const onSubmit: SubmitHandler<OnboardingFormValues> = (data) => {
    console.log("Onboarding data:", data);
    // Here you would save the data to your backend
    router.push("/dashboard");
  };

  const progress = ((currentStep + 1) / (steps.length + 1)) * 100;

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <CardTitle className="font-headline text-2xl">{steps[currentStep].title}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && (
                <div className="space-y-4">
                  <Label>Gender</Label>
                  <RadioGroup
                    defaultValue={getValues("gender")}
                    onValueChange={(value: "male" | "female" | "other") => form.setValue("gender", value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Prefer not to say</Label>
                    </div>
                  </RadioGroup>
                </div>
              )}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" {...register("age")} />
                    {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input id="weight" type="number" {...register("weight")} />
                      {errors.weight && <p className="text-sm text-destructive">{errors.weight.message}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="height">Height (cm)</Label>
                      <Input id="height" type="number" {...register("height")} />
                      {errors.height && <p className="text-sm text-destructive">{errors.height.message}</p>}
                    </div>
                  </div>
                </div>
              )}
              {currentStep === 2 && (
                <div className="space-y-2">
                  <Label>What are your main goals?</Label>
                  <CardDescription>Select all that apply.</CardDescription>
                  {goalsList.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2 rounded-md border p-3">
                      <Checkbox
                        id={item.id}
                        onCheckedChange={(checked) => {
                          const currentGoals = getValues("goals") || [];
                          if (checked) {
                            form.setValue("goals", [...currentGoals, item.id]);
                          } else {
                            form.setValue("goals", currentGoals.filter((g) => g !== item.id));
                          }
                        }}
                        checked={getValues("goals")?.includes(item.id)}
                      />
                      <Label htmlFor={item.id} className="font-normal">{item.label}</Label>
                    </div>
                  ))}
                  {errors.goals && <p className="text-sm text-destructive">{errors.goals.message}</p>}
                </div>
              )}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <Label htmlFor="activityLevel">Describe your activity level</Label>
                   <Select
                    defaultValue={getValues("activityLevel")}
                    onValueChange={(value) => form.setValue("activityLevel", value)}
                  >
                    <SelectTrigger id="activityLevel">
                      <SelectValue placeholder="Select your activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                      <SelectItem value="lightly_active">Lightly active (light exercise/sports 1-3 days/week)</SelectItem>
                      <SelectItem value="moderately_active">Moderately active (moderate exercise/sports 3-5 days/week)</SelectItem>
                      <SelectItem value="very_active">Very active (hard exercise/sports 6-7 days a week)</SelectItem>
                      <SelectItem value="extra_active">Extra active (very hard exercise/sports & physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.activityLevel && <p className="text-sm text-destructive">{errors.activityLevel.message}</p>}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          {currentStep < steps.length - 1 ? (
            <Button type="button" onClick={nextStep}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit">
              Finish Onboarding
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
