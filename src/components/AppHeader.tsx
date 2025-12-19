"use client";

import Link from "next/link";
import { JaemiTymLogo } from "./icons/JaemiTymLogo";
import { UserNav } from "./UserNav";
import type { City, User } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { cities } from "@/lib/data";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function AppHeader({ city }: { city?: City }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('jaemiTymUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleCityChange = (cityId: string) => {
    router.push(`/movies/${cityId}`);
  };
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/city-select" className="mr-6 flex items-center space-x-2">
          <JaemiTymLogo className="h-8 w-8" />
          <span className="hidden font-bold sm:inline-block">JaemiTym</span>
        </Link>
        <div className="flex-1">
          {city && (
             <Select value={city.id} onValueChange={handleCityChange}>
              <SelectTrigger className="w-auto sm:w-[200px] border-0 bg-transparent text-lg font-semibold focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Select a city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map(c => (
                  <SelectItem key={c.id} value={c.id}>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{c.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
        <div className="flex items-center gap-4">
          {user && <UserNav user={user} />}
        </div>
      </div>
    </header>
  );
}
