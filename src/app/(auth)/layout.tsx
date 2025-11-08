import Link from "next/link";
import { AppLogo } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
       <div className="absolute top-4 left-4">
        <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold text-primary">
          <AppLogo className="h-8 w-8" />
          <span>VicCalary</span>
        </Link>
      </div>
        {children}
    </div>
  );
}
