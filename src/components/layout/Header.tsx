"use client";

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import Logo from './Logo';
import { usePathname } from 'next/navigation';

const Header = () => {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isAuthPage = pathname === '/' || pathname === '/signup';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href={isAuthenticated ? "/city-select" : "/"} className="flex items-center gap-2">
          <Logo />
        </Link>
        <div className="flex items-center gap-4">
          {!isAuthenticated && isAuthPage && (
             <Button asChild variant="outline">
                <Link href={pathname === '/' ? '/signup' : '/'}>
                  {pathname === '/' ? 'Sign Up' : 'Login'}
                </Link>
              </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
