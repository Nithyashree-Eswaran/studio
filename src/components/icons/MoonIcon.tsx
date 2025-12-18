import { cn } from "@/lib/utils";
import type { SeatStatus } from "@/lib/types";

type MoonIconProps = React.SVGProps<SVGSVGElement> & {
    status: SeatStatus | 'selected';
};

export function MoonIcon({ status, className, ...props }: MoonIconProps) {
    const statusClasses = {
        available: "text-foreground/50 hover:text-primary cursor-pointer",
        selected: "text-primary cursor-pointer",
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
            className={cn("transition-colors", statusClasses[status], className)}
            {...props}
        >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" 
                className={cn({
                    "fill-current": status === 'selected' || status === 'locked',
                    "fill-transparent": status === 'available',
                    "fill-current opacity-50": status === 'booked'
                })}
            />
        </svg>
    );
}
