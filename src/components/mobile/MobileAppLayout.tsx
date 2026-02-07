import { ReactNode } from "react";
import { MobileHeader } from "./MobileHeader";
import { BottomNav } from "./BottomNav";

interface MobileAppLayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  headerTitle: string;
  showLogo?: boolean;
}

export function MobileAppLayout({
  children,
  activeTab,
  onTabChange,
  headerTitle,
  showLogo = false,
}: MobileAppLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Mobile viewport container */}
      <div className="max-w-[480px] mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden">
        {/* Header */}
        <MobileHeader title={headerTitle} showLogo={showLogo} />

        {/* Main Content with padding for fixed header and bottom nav */}
        <main className="pt-14 pb-20 px-4 h-screen overflow-y-auto scroll-smooth">
          <div className="py-4">
            {children}
          </div>
        </main>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
      </div>
    </div>
  );
}