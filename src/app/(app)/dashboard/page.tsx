import {
  Activity,
  Droplets,
} from "lucide-react";
import CalorieTracker from "@/components/dashboard/calorie-tracker";
import DailyVerse from "@/components/dashboard/daily-verse";
import MealSuggestions from "@/components/dashboard/meal-suggestions";
import ProgressSummary from "@/components/dashboard/progress-summary";

export default function DashboardPage() {
  return (
    <>
       <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Today&apos;s Dashboard
        </h1>
      </div>
      <div
        className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4"
      >
        <CalorieTracker consumed={1250} goal={2200} />
        <ProgressSummary title="Water Intake" value={6} goal={8} unit="glasses" icon={Droplets} />
        <ProgressSummary title="Activity" value={30} goal={60} unit="minutes" icon={Activity} />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <MealSuggestions />
        <div className="xl:col-span-2">
            <DailyVerse />
        </div>
      </div>
    </>
  );
}
