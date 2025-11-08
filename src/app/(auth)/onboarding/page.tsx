"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

const steps = [
    { id: "name", title: "Let’s start by getting to know you better. What’s your full name or preferred name?" },
    { id: "gender", title: "Select your gender for accurate metabolic and health calculations." },
    { id: "age", title: "How old are you?" },
    { id: "height_weight", title: "Please provide your height and current weight." },
    { id: "target_weight", title: "What is your target weight, and when do you wish to achieve it?" },
    { id: "objectives", title: "Which of the following objectives reflect your personal goals?" },
    { id: "lifestyle", title: "Which best describes your daily routine?" },
    { id: "diet", title: "Select your dietary preference and any restrictions." },
    { id: "location", title: "Where do you currently live?" },
    { id: "budget", title: "How much are you willing to spend on your monthly food plan?" },
    { id: "meal_times", title: "When do you usually take your meals?" },
    { id: "activity", title: "How often do you exercise or engage in physical activity?" },
    { id: "medical", title: "Do you have any existing medical conditions, recent surgeries, or medications that affect your diet?" },
    { id: "motivation", title: "What motivates you most when following a goal?" },
    { id: "confirm", title: "Before we finalize your personalized plan, please confirm that all data you’ve entered is accurate." },
];

const healthObjectives = [
    { id: "fat_reduction", label: "Fat reduction" },
    { id: "muscle_development", label: "Muscle development" },
    { id: "body_recomposition", label: "Body recomposition (toning)" },
    { id: "weight_maintenance", label: "Weight maintenance" },
    { id: "medical_nutrition", label: "Medical/therapeutic nutrition" },
    { id: "energy_focus", label: "Energy and focus optimization" },
    { id: "clean_eating", label: "Clean eating and digestive reset" },
    { id: "overall_wellness", label: "Overall wellness and balance" },
];

const lifestyleOptions = [
    "Sedentary (office-based/minimal movement)",
    "Moderately active (frequent walking or standing)",
    "Highly active (manual work or daily exercise)",
    "Athlete/Intensive training routine",
];

const dietOptions = [
    { id: "standard", label: "Standard/No restriction" },
    { id: "halal", label: "Halal" },
    { id: "vegetarian", label: "Vegetarian" },
    { id: "vegan", label: "Vegan" },
    { id: "low_carb", label: "Low-carb" },
    { id: "low_fat", label: "Low-fat" },
];

const activityLevels = [
    "Rarely",
    "1–2 times/week",
    "3–4 times/week",
    "5+ times/week",
    "Daily intensive training",
];

const motivationOptions = [
    "Visual progress and data tracking",
    "Encouraging messages and spiritual reflection",
    "Community accountability and social challenges",
    "Structured goals and milestone rewards",
];


export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  // State for all onboarding data
  const [formData, setFormData] = useState({
    name: "",
    gender: "Male",
    age: 30,
    height: 175,
    weight: 70,
    targetWeight: 68,
    targetDate: "",
    healthObjectives: [] as string[],
    lifestyle: "",
    diet: [] as string[],
    customDiet: "",
    location: "",
    budget: "",
    mealTimes: { breakfast: "08:00", lunch: "13:00", dinner: "19:00" },
    activityLevel: "",
    medicalInfo: "",
    motivation: [] as string[],
  });

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMultiSelect = (field: keyof typeof formData, value: string) => {
    setFormData(prev => {
        const list = (prev[field] as string[]);
        const newList = list.includes(value) ? list.filter(item => item !== value) : [...list, value];
        return { ...prev, [field]: newList };
    });
  }


  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    } else {
        // In a real app, save this data to the backend
        console.log("Onboarding data:", formData)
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

  const renderStepContent = () => {
      const stepId = steps[currentStep].id;
      switch(stepId) {
          case 'name':
              return <Input type="text" placeholder="Your name" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className="h-12 text-center text-lg" />;
          case 'gender':
              return (
                <RadioGroup value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)} className="grid grid-cols-2 gap-4">
                     <Label htmlFor="male" className={`flex flex-col items-center justify-center p-8 border-2 rounded-2xl cursor-pointer ${formData.gender === 'Male' ? 'bg-primary/10 border-primary' : ''}`}>
                        <RadioGroupItem value="Male" id="male" className="sr-only" />
                        <span className="text-5xl mb-4">👨</span>
                        <span className="font-bold text-lg">Male</span>
                    </Label>
                    <Label htmlFor="female" className={`flex flex-col items-center justify-center p-8 border-2 rounded-2xl cursor-pointer ${formData.gender === 'Female' ? 'bg-primary/10 border-primary' : ''}`}>
                        <RadioGroupItem value="Female" id="female" className="sr-only" />
                        <span className="text-5xl mb-4">👩</span>
                        <span className="font-bold text-lg">Female</span>
                    </Label>
                </RadioGroup>
              );
          case 'age':
            return (
                <div className="space-y-4 text-center flex flex-col items-center">
                    <div className="text-6xl font-bold text-primary">{formData.age}</div>
                    <Slider
                        defaultValue={[formData.age]}
                        max={100}
                        min={10}
                        step={1}
                        onValueChange={(value) => handleInputChange('age', value[0])}
                        className="w-full"
                    />
                </div>
            );
          case 'height_weight':
              return (
                  <div className="space-y-6">
                      <div>
                          <Label>Height (cm)</Label>
                          <Input type="number" placeholder="e.g. 175" value={formData.height} onChange={(e) => handleInputChange('height', parseInt(e.target.value))} className="h-12 text-lg"/>
                      </div>
                      <div>
                          <Label>Weight (kg)</Label>
                          <Input type="number" placeholder="e.g. 70" value={formData.weight} onChange={(e) => handleInputChange('weight', parseInt(e.target.value))} className="h-12 text-lg"/>
                      </div>
                  </div>
              );
          case 'target_weight':
            return (
                 <div className="space-y-6">
                    <div>
                        <Label>Target Weight (kg)</Label>
                        <Input type="number" placeholder="e.g. 68" value={formData.targetWeight} onChange={(e) => handleInputChange('targetWeight', parseInt(e.target.value))} className="h-12 text-lg"/>
                    </div>
                    <div>
                        <Label>Target Date</Label>
                        <Input type="date" value={formData.targetDate} onChange={(e) => handleInputChange('targetDate', e.target.value)} className="h-12 text-lg"/>
                    </div>
                </div>
            );
          case 'objectives':
             return (
                 <div className="space-y-3">
                     {healthObjectives.map(obj => (
                         <Label key={obj.id} htmlFor={obj.id} className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all cursor-pointer ${formData.healthObjectives.includes(obj.id) ? 'border-primary bg-primary/10' : 'border-border'}`}>
                             <Checkbox id={obj.id} checked={formData.healthObjectives.includes(obj.id)} onCheckedChange={() => handleMultiSelect('healthObjectives', obj.id)} />
                             <span>{obj.label}</span>
                         </Label>
                     ))}
                 </div>
             );
          case 'lifestyle':
            return (
                 <RadioGroup value={formData.lifestyle} onValueChange={(value) => handleInputChange('lifestyle', value)} className="space-y-3">
                    {lifestyleOptions.map(opt => (
                        <Label key={opt} htmlFor={opt} className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all cursor-pointer ${formData.lifestyle === opt ? 'border-primary bg-primary/10' : 'border-border'}`}>
                            <RadioGroupItem value={opt} id={opt} />
                            <span>{opt}</span>
                        </Label>
                    ))}
                 </RadioGroup>
            );
          case 'diet':
            return (
                 <div className="space-y-3">
                    {dietOptions.map(opt => (
                        <Label key={opt.id} htmlFor={opt.id} className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all cursor-pointer ${formData.diet.includes(opt.id) ? 'border-primary bg-primary/10' : 'border-border'}`}>
                            <Checkbox id={opt.id} checked={formData.diet.includes(opt.id)} onCheckedChange={() => handleMultiSelect('diet', opt.id)} />
                            <span>{opt.label}</span>
                        </Label>
                    ))}
                    <Textarea placeholder="Any other allergies, intolerances, or restricted ingredients?" value={formData.customDiet} onChange={(e) => handleInputChange('customDiet', e.target.value)} />
                </div>
            );
          case 'location':
              return <Input type="text" placeholder="e.g. London, UK" value={formData.location} onChange={(e) => handleInputChange('location', e.target.value)} className="h-12 text-center text-lg"/>;
          case 'budget':
              return <Input type="number" placeholder="e.g. 300" value={formData.budget} onChange={(e) => handleInputChange('budget', e.target.value)} className="h-12 text-center text-lg"/>;
          case 'meal_times':
              return (
                  <div className="space-y-4">
                      <div>
                          <Label>Breakfast Time</Label>
                          <Input type="time" value={formData.mealTimes.breakfast} onChange={(e) => handleInputChange('mealTimes', {...formData.mealTimes, breakfast: e.target.value})} className="h-12 text-lg"/>
                      </div>
                      <div>
                          <Label>Lunch Time</Label>
                          <Input type="time" value={formData.mealTimes.lunch} onChange={(e) => handleInputChange('mealTimes', {...formData.mealTimes, lunch: e.target.value})} className="h-12 text-lg"/>
                      </div>
                      <div>
                          <Label>Dinner Time</Label>
                          <Input type="time" value={formData.mealTimes.dinner} onChange={(e) => handleInputChange('mealTimes', {...formData.mealTimes, dinner: e.target.value})} className="h-12 text-lg"/>
                      </div>
                  </div>
              );
          case 'activity':
              return (
                 <RadioGroup value={formData.activityLevel} onValueChange={(value) => handleInputChange('activityLevel', value)} className="space-y-3">
                    {activityLevels.map(level => (
                        <Label key={level} htmlFor={level} className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all cursor-pointer ${formData.activityLevel === level ? 'border-primary bg-primary/10' : 'border-border'}`}>
                            <RadioGroupItem value={level} id={level} />
                            <span>{level}</span>
                        </Label>
                    ))}
                 </RadioGroup>
              );
          case 'medical':
              return <Textarea placeholder="Describe any conditions, surgeries, or medications..." value={formData.medicalInfo} onChange={(e) => handleInputChange('medicalInfo', e.target.value)} className="min-h-[120px] text-lg"/>;
          case 'motivation':
             return (
                 <div className="space-y-3">
                     {motivationOptions.map(opt => (
                         <Label key={opt} htmlFor={opt} className={`flex items-center gap-4 p-4 border-2 rounded-xl text-lg font-semibold transition-all cursor-pointer ${formData.motivation.includes(opt) ? 'border-primary bg-primary/10' : 'border-border'}`}>
                             <Checkbox id={opt} checked={formData.motivation.includes(opt)} onCheckedChange={() => handleMultiSelect('motivation', opt)} />
                             <span>{opt}</span>
                         </Label>
                     ))}
                 </div>
             );
          case 'confirm':
            return (
                <div className="text-center space-y-4">
                    <p>Your wellness path will now be built based on your answers.</p>
                    <Label htmlFor="confirm-accuracy" className="flex items-center justify-center gap-2">
                         <Checkbox id="confirm-accuracy" required />
                         <span>I confirm my data is accurate.</span>
                    </Label>
                </div>
            )
          default:
              return null;
      }
  }

  return (
    <div className="flex flex-col min-h-screen p-4 bg-background text-foreground">
      <header className="flex items-center gap-4 py-4 sticky top-0 bg-background z-10">
          <Button variant="ghost" size="icon" onClick={prevStep}>
              <ArrowLeft />
          </Button>
          <div className="flex-1 px-2">
            <div className="h-2 bg-secondary rounded-full">
                <div className="h-2 bg-primary rounded-full" style={{width: `${progress}%`, transition: 'width 0.3s ease-in-out'}}></div>
            </div>
          </div>
          <Image src="https://i.imgur.com/L4u2395.jpeg" alt="VicCalary Logo" width={24} height={24} className="rounded-full" />
      </header>

      <main className="flex-grow flex flex-col justify-center">
           <div className="text-center my-8">
              <p className="text-sm font-bold text-primary">STEP {currentStep + 1} OF {steps.length}</p>
              <h1 className="text-2xl sm:text-3xl font-bold font-headline">{steps[currentStep].title}</h1>
           </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <div className="max-w-md mx-auto w-full">
                    {renderStepContent()}
                </div>
              </motion.div>
            </AnimatePresence>
      </main>

      <footer className="mt-auto pt-6 flex items-center justify-end sticky bottom-0 bg-background pb-4">
            <Button onClick={nextStep} size="lg" className="rounded-full bg-primary text-black font-bold h-14 w-14 p-0">
                <ChevronRight className="h-8 w-8"/>
            </Button>
      </footer>
    </div>
  );
}
