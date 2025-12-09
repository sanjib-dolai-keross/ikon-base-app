import { TooltipContent, TooltipProvider, TooltipTrigger } from "ikoncomponents";
import { Tooltip as TooltipComp } from "ikoncomponents"; 
export function Tooltip({ tooltipContent, children }: { tooltipContent: string | React.ReactNode, children: React.ReactNode }) {
    return (
        <TooltipProvider>
            <TooltipComp>
                <TooltipTrigger asChild>
                    {children}
                </TooltipTrigger>
                <TooltipContent>
                    {tooltipContent}
                </TooltipContent>
            </TooltipComp>
        </TooltipProvider>
    );
}