import { AppSidebar } from '../app-sidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  return (
    <SidebarProvider>
      <AppSidebar userType="farmer" onLogout={() => console.log('Logout clicked')} />
    </SidebarProvider>
  );
}
