import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const userProfileData = {
  name: "Aisha Ahmed",
  email: "aisha.ahmed@example.com",
  age: 28,
  weight: 65, // kg
  height: 168, // cm
  gender: "Female",
  goals: ["Improve Diet Quality", "Increase Energy Levels"],
  activityLevel: "Lightly Active",
  memberSince: "2023-01-15",
};

const ProfileItem = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex justify-between py-2">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
);

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((p) =>
    p.imageHint.includes("profile")
  );

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          My Profile
        </h1>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            {userAvatar && (
              <Image
                src={userAvatar.imageUrl}
                alt="User avatar"
                width={128}
                height={128}
                className="rounded-full mb-4"
                data-ai-hint={userAvatar.imageHint}
              />
            )}
            <h2 className="text-2xl font-bold font-headline">{userProfileData.name}</h2>
            <p className="text-muted-foreground">{userProfileData.email}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Member since {new Date(userProfileData.memberSince).toLocaleDateString()}
            </p>
            <Button className="mt-4">Edit Profile</Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Your personal and health-related information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <ProfileItem label="Full Name" value={userProfileData.name} />
              <Separator />
              <ProfileItem label="Email Address" value={userProfileData.email} />
              <Separator />
              <ProfileItem label="Gender" value={userProfileData.gender} />
               <Separator />
               <h3 className="text-lg font-semibold pt-4">Health Metrics</h3>
               <ProfileItem label="Age" value={`${userProfileData.age} years`} />
              <Separator />
              <ProfileItem label="Weight" value={`${userProfileData.weight} kg`} />
              <Separator />
              <ProfileItem label="Height" value={`${userProfileData.height} cm`} />
              <Separator />
              <h3 className="text-lg font-semibold pt-4">Goals & Activity</h3>
               <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Goals</span>
                <div className="flex flex-wrap gap-2 justify-end max-w-[70%]">
                    {userProfileData.goals.map(goal => <Badge key={goal} variant="secondary">{goal}</Badge>)}
                </div>
              </div>
              <Separator />
              <ProfileItem label="Activity Level" value={userProfileData.activityLevel} />

            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
