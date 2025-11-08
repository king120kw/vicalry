import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function FoodDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Nutrition Details
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Food Item {params.id}</CardTitle>
          <CardDescription>
            Detailed nutritional information for this food item.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Food detail page is under construction.</p>
        </CardContent>
      </Card>
    </>
  );
}
