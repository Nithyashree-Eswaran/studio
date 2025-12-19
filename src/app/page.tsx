'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';
import { JaemiTymLogo } from '@/components/icons/JaemiTymLogo';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
});

export default function SplashPage() {
  const router = useRouter();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        router.push('/login');
      }, 500); // Transition duration
    }, 3000); // Total splash duration

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div
      className={cn(
        'flex h-screen w-full flex-col items-center justify-center bg-black text-center transition-opacity duration-500',
        poppins.className,
        exiting ? 'opacity-0' : 'opacity-100'
      )}
    >
      <div className="animate-fade-in-bottom opacity-0 [--animation-delay:200ms]">
        <p
          className="text-lg tracking-wider text-[#C7A8FF] opacity-90"
          style={{ letterSpacing: '0.02em' }}
        >
          Discover. Watch. Feel.
        </p>
      </div>
      <div className="relative animate-scale-in-fade opacity-0 [--animation-delay:800ms]">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#9F72FF] to-[#E2C6FF] blur-3xl glow-pulse"></div>
        <h1 className="mt-4 text-5xl font-bold">
          <span className="bg-gradient-to-r from-[#9F72FF] to-[#E2C6FF] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(159,114,255,0.3)]">
            Welcome to JaemiTym
          </span>
        </h1>
      </div>
      <div className="animate-fade-in opacity-0 [--animation-delay:1500ms] [--animation-duration:900ms]">
        <p className="mt-4 text-base text-[#D0CBE0] opacity-80">
          Your Time for Entertainment
        </p>
      </div>
    </div>
  );
}
