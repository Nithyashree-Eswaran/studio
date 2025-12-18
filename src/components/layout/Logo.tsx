import { Ticket } from 'lucide-react';
import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2 text-primary-foreground">
      <Ticket className="h-6 w-6" />
      <span className="text-xl font-bold tracking-tight">MiniBookMyShow</span>
    </div>
  );
};

export default Logo;
