import { Ticket } from 'lucide-react';
import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2 text-primary">
      <Ticket className="h-7 w-7" />
      <span className="text-xl font-bold tracking-tight text-foreground">MiniBookMyShow</span>
    </div>
  );
};

export default Logo;
