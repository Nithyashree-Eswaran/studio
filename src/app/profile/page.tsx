import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockUser } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Pencil, User, Mail, MapPin, Calendar, Bell, Palette, LogOut, ChevronRight, Edit } from "lucide-react";
import Link from "next/link";

const ProfileSettingItem = ({ icon: Icon, label, href }: { icon: React.ElementType, label: string, href: string }) => (
    <Link href={href}>
      <div className="flex items-center p-3 -m-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
        <Icon className="h-5 w-5 text-primary mr-4" />
        <span className="flex-grow text-sm font-medium">{label}</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </Link>
);


export default async function ProfilePage() {
  const user = mockUser;

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  }

  return (
    <>
      <AppHeader />
      <div className="container max-w-4xl py-12">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-12 animate-fade-in-bottom opacity-0">
          <div className="relative mb-4">
              <Avatar className="h-28 w-28 ring-4 ring-primary/50 ring-offset-4 ring-offset-background">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8 border-2 border-background">
                  <Edit className="h-4 w-4" />
              </Button>
          </div>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* User Details */}
            <Card className="animate-fade-in-bottom opacity-0 [--animation-delay:200ms]">
                <CardHeader>
                    <CardTitle>Your Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center">
                        <User className="h-5 w-5 text-primary mr-3"/>
                        <div className="text-sm">
                            <p className="text-muted-foreground">Full Name</p>
                            <p className="font-semibold">{user.name}</p>
                        </div>
                   </div>
                   <Separator />
                   <div className="flex items-center">
                        <Mail className="h-5 w-5 text-primary mr-3"/>
                        <div className="text-sm">
                            <p className="text-muted-foreground">Email ID</p>
                            <p className="font-semibold">{user.email}</p>
                        </div>
                   </div>
                   <Separator />
                    <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-primary mr-3"/>
                        <div className="text-sm">
                            <p className="text-muted-foreground">Selected City</p>
                            <p className="font-semibold">{user.city}</p>
                        </div>
                   </div>
                   <Separator />
                   <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-primary mr-3"/>
                        <div className="text-sm">
                            <p className="text-muted-foreground">Joined On</p>
                            <p className="font-semibold">{new Date(user.createdAt).toLocaleDateString()}</p>
                        </div>
                   </div>
                </CardContent>
            </Card>

            {/* Profile Settings */}
            <Card className="animate-fade-in-bottom opacity-0 [--animation-delay:400ms]">
                <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <ProfileSettingItem icon={Pencil} label="Edit Name" href="#" />
                    <ProfileSettingItem icon={MapPin} label="Change City" href="/city-select" />
                    <ProfileSetting-item icon={Bell} label="Notification Settings" href="#" />
                    <ProfileSettingItem icon={Palette} label="Dark Mode" href="#" />
                    <ProfileSettingItem icon={LogOut} label="Logout" href="/login" />
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
