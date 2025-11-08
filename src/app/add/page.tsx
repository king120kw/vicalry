// This is a placeholder for the add screen.
// The user can add meals, activities, etc. from here.
// The design shows this as a central action button in the nav bar.

import { Camera, Barcode, ChefHat } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const addActions = [
  { href: "/scan-food", icon: Camera, label: "Scan Food", description: "Use your camera to identify a meal" },
  { href: "/scan-product", icon: Barcode, label: "Scan Barcode", description: "Scan a product's barcode for nutritional info" },
  { href: "/cook", icon: ChefHat, label: "Cook a Recipe", description: "Follow a guided recipe to cook a meal" },
];

export default function AddPage() {
  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Add to your journey</h1>
        <p className="text-muted-foreground">What would you like to track?</p>
      </div>

      <div className="grid gap-4">
        {addActions.map((action) => (
          <Link href={action.href} key={action.label}>
            <Card className="hover:bg-secondary">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/20 text-primary p-3 rounded-xl">
                  <action.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>{action.label}</CardTitle>
                  <CardDescription>{action.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
