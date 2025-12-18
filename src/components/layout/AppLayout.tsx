
"use client"

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import Logo from './Logo';
import Header from './Header';
import { Home, Clapperboard, Video, Settings, HelpCircle, Ticket, LogOut, UserCircle } from 'lucide-react';
import { Button } from '../ui/button';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();

  const isAuthPage = pathname === '/' || pathname === '/signup';

  if (isAuthPage) {
    return (
       <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
        </div>
    );
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader>
            <div className="flex items-center gap-2">
                <Logo />
            </div>
            <SidebarTrigger />
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/city-select" tooltip="Home" isActive={pathname.startsWith('/city-select')}>
                        <Home />
                        <span>Home</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                     <SidebarMenuButton href="/movies/mumbai" tooltip="Movies" isActive={pathname.startsWith('/movies')}>
                        <Clapperboard />
                        <span>Movies</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/bookings" tooltip="My Bookings">
                        <Ticket />
                        <span>My Bookings</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="#" tooltip="Settings">
                        <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton href="#" tooltip="Help">
                        <HelpCircle />
                        <span>Help</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
            <div className="container flex h-16 max-w-7xl items-center justify-end">
                <div className="flex items-center gap-4">
                {isAuthenticated ? (
                    <>
                    <div className="flex items-center gap-2 text-foreground">
                        <UserCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">{user?.name}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={logout} className="text-foreground hover:bg-muted">
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                    </>
                ) : null}
                </div>
            </div>
        </header>
        <main className="flex-1">{children}</main>
      </SidebarInset>
    </>
  );
}
