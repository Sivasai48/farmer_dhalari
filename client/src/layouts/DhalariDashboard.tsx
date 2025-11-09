import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useLocation } from "wouter";

interface DhalariDashboardProps {
  children: React.ReactNode;
}

export default function DhalariDashboard({ children }: DhalariDashboardProps) {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    console.log('Dhalari logged out');
    setLocation('/');
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar userType="dhalari" onLogout={handleLogout} />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between px-4 py-2 border-b h-16">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Dhalari Portal</span>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
