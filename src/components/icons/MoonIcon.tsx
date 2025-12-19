import { cn } from "@/lib/utils";
import type { SeatStatus } from "@/lib/types";

type MoonIconProps = React.SVGProps<SVGSVGElement> & {
    status: SeatStatus | 'selected';
};

export function MoonIcon({ status, className, ...props }: MoonIconProps) {
    const statusClasses = {
        available: "text-foreground/20 hover:text-primary cursor-pointer",
        selected: "text-primary cursor-pointer drop-shadow-[0_0_8px_hsl(var(--primary))]",
        locked: "text-yellow-500 cursor-not-allowed",
        booked: "text-muted-foreground/30 cursor-not-allowed",
    };

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("transition-all duration-200", statusClasses[status], className)}
            {...props}
        >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" 
                className={cn({
                    "fill-primary": status === 'selected',
                    "fill-transparent hover:fill-primary/20": status === 'available',
                    "fill-current": status === 'locked',
                    "fill-current opacity-50": status === 'booked'
                })}
            />
        </svg>
    );
}
