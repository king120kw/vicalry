"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ChevronRight, Weight, TrendingUp, VenetianMask } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { AppLogo, FemaleIcon, MaleIcon, OtherGenderIcon } from "@/components/icons";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const steps = [
  { id: "age", title: "What's your Age?" },
  { id: "weight", title: "What's your current weight right now?" },
  { id: "goal", title: "What goal do you have in mind?" },
  { id: "gender", title: "What's your gender?" },
];

const goals = [
  { value: "lose_weight", label: "Lose weight", icon: () => <Weight className="h-6 w-6" /> },
  { value: "maintain_weight", label: "Maintain weight", icon: () => <TrendingUp className="h-6 w-6" /> },
  { value: "gain_weight", label: "Gain weight", icon: () => <VenetianMask className="h-6 w-6" /> },
];

const genders = [
    { value: "female", label: "Female", icon: FemaleIcon },
    { value: "male", label: "Male", icon: MaleIcon },
    { value: "other", label: "Other", icon: OtherGenderIcon },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [age, setAge] = useState(19);
  const [weight, setWeight] = useState(62);
  const [weightUnit, setWeightUnit] = useState("kg");
  const [goal, setGoal] = useState("maintain_weight");
  const [gender, setGender] = useState("male");
  const router = useRouter();


  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    } else {
        // In a real app, save this data to the backend
        console.log({age, weight, weightUnit, goal, gender})
        router.push("/dashboard");
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    } else {
        router.back();
    }
  };


  const progress = ((currentStep + 1) / (steps.length)) * 100;

  return (
    <div className="flex flex-col min-h-screen p-6 bg-background text-foreground">
      <header className="flex items-center gap-4 py-4">
          <Button variant="ghost" size="icon" onClick={prevStep}>
              <ArrowLeft />
          </Button>
          <AppLogo className="h-6 w-auto absolute left-1/2 -translate-x-1/2" />
           <p className="ml-auto text-sm font-bold">{currentStep + 1} of {steps.length}</p>
      </header>

      <main className="flex-grow flex flex-col justify-between">
           <div className="text-center my-8">
              <h1 className="text-2xl sm:text-3xl font-bold">{steps[currentStep].title}</h1>
           </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-grow flex flex-col justify-center"
              >
                <div className="max-w-md mx-auto w-full">
                  {steps[currentStep].id === 'age' && (
                     <div className="space-y-8 text-center flex flex-col items-center">
                       <div className="text-2xl text-muted-foreground">{age - 2}</div>
                       <div className="text-3xl text-muted-foreground">{age - 1}</div>
                       <div className="text-5xl font-bold text-primary">{age}</div>
                       <div className="text-3xl text-muted-foreground">{age + 1}</div>
                       <div className="text-2xl text-muted-foreground">{age + 2}</div>
                       <Slider 
                        defaultValue={[age]}
                        max={100}
                        min={10}
                        step={1}
                        onValueChange={(value) => setAge(value[0])}
                        className="w-full"
                       />
                     </div>
                  )}
                  {steps[currentStep].id === "weight" && (
                    <div className="bg-primary/20 rounded-3xl p-6 flex flex-col items-center">
                        <ToggleGroup type="single" value={weightUnit} onValueChange={(value) => value && setWeightUnit(value)} className="bg-background rounded-full p-1 mb-8">
                            <ToggleGroupItem value="kg" className="rounded-full px-8 data-[state=on]:bg-primary data-[state=on]:text-black">Kg</ToggleGroupItem>
                             <ToggleGroupItem value="lbs" className="rounded-full px-8 data-[state=on]:bg-primary data-[state=on]:text-black">Lbs</ToggleGroupItem>
                        </ToggleGroup>
                         <h2 className="text-5xl font-bold text-center text-primary-foreground mb-4">{weight} <span className="text-lg">{weightUnit}</span></h2>

                         <Slider 
                            defaultValue={[weight]}
                            max={weightUnit === 'kg' ? 200 : 440}
                            min={weightUnit === 'kg' ? 30 : 66}
                            step={1}
                            onValueChange={(value) => setWeight(value[0])}
                            className="w-full"
                        />

                    </div>
                  )}
                  {steps[currentStep].id === "goal" && (
                    <RadioGroup value={goal} onValueChange={setGoal} className="space-y-4">
                        {goals.map((g) => (
                           <div key={g.value}>
                               <RadioGroupItem value={g.value} id={g.value} className="sr-only" />
                               <Label 
                                htmlFor={g.value}
                                className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all ${goal === g.value ? 'border-accent bg-accent/10' : 'border-border'}`}
                                >
                                    <div className={`p-3 rounded-full ${goal === g.value ? 'bg-accent/20 text-accent' : 'bg-secondary'}`}>
                                        <g.icon />
                                    </div>
                                    <span>{g.label}</span>
                                    <div className={`ml-auto w-6 h-6 rounded-full border-2 ${goal === g.value ? 'border-accent bg-accent' : 'border-border'}`} />
                               </Label>
                           </div>
                        ))}
                    </RadioGroup>
                  )}
                  
                  {steps[currentStep].id === "gender" && (
                     <RadioGroup value={gender} onValueChange={setGender} className="space-y-4">
                        {genders.map((g) => (
                           <div key={g.value}>
                               <RadioGroupItem value={g.value} id={g.value} className="sr-only" />
                               <Label 
                                htmlFor={g.value}
                                className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all ${gender === g.value ? 'border-accent bg-accent/10' : 'border-border'}`}
                                >
                                    <div className={`p-3 rounded-full text-white ${gender === g.value ? 'bg-accent' : 'bg-primary'}`}>
                                        <g.icon className="h-6 w-6" />
                                    </div>
                                    <span>{g.label}</span>
                                    <div className={`ml-auto w-6 h-6 rounded-full border-2 flex items-center justify-center ${gender === g.value ? 'border-accent' : 'border-border'}`}>
                                      {gender === g.value && <div className="w-3 h-3 rounded-full bg-accent" />}
                                    </div>
                               </Label>
                           </div>
                        ))}
                    </RadioGroup>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
      </main>

      <footer className="mt-auto pt-6 flex items-center justify-between">
            <Button variant="ghost" onClick={() => router.push('/dashboard')}>Skip</Button>
            <Button onClick={nextStep} size="lg" className="rounded-full bg-primary text-black font-bold">
                Continue <ChevronRight className="ml-2 h-5 w-5"/>
            </Button>
      </footer>
    </div>
  );
}
