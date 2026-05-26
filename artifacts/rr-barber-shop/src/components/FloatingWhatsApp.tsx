import React from "react";
import { SiWhatsapp } from "react-icons/si";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href="https://wa.me/5583998854106"
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
            >
              <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-75" />
              <SiWhatsapp size={28} className="relative z-10" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="left" className="bg-card text-foreground border-border mr-2 font-medium font-sans">
            <p>Fale conosco</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
