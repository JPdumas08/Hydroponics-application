import { Bell, Menu } from "lucide-react";
import logo from "figma:asset/5ac9eeee598dd26d74dfe02224a9c9d359f18303.png";

interface MobileHeaderProps {
  title: string;
  showLogo?: boolean;
}

export function MobileHeader({ title, showLogo = false }: MobileHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-[#2d7a3e] shadow-md z-40">
      <div className="max-w-[480px] mx-auto px-4 h-14 flex items-center justify-between">
        {showLogo ? (
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <span className="text-white font-semibold text-sm">City Agriculture</span>
          </div>
        ) : (
          <h1 className="text-white font-semibold">{title}</h1>
        )}
        
        <div className="flex items-center gap-3">
          <button className="text-white p-1.5 hover:bg-[#236630] rounded-full transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="text-white p-1.5 hover:bg-[#236630] rounded-full transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
