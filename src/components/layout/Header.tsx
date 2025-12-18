"use client";

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import Logo from './Logo';
import { UserCircle, LogOut } from 'lucide-react';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-primary shadow-sm">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href={isAuthenticated ? "/city-select" : "/"} className="flex items-center gap-2">
          <Logo />
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 text-primary-foreground">
                <UserCircle className="h-5 w-5" />
                <span className="text-sm font-medium">{user?.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <Button asChild variant="secondary">
              <Link href="/">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
