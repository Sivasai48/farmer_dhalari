import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { Sprout, TrendingUp, Users, HelpCircle, MessageSquare, LogOut, FileText, User } from "lucide-react";
import { Link, useLocation } from "wouter";

interface AppSidebarProps {
  userType: "farmer" | "dhalari";
  onLogout?: () => void;
}

export function AppSidebar({ userType, onLogout }: AppSidebarProps) {
  const [location] = useLocation();

  const farmerItems = [
    { title: "Crop Prediction", url: "/farmer/crop-prediction", icon: Sprout },
    { title: "Price Prediction", url: "/farmer/price-prediction", icon: TrendingUp },
    { title: "Dhalari Info", url: "/farmer/dhalari-info", icon: Users },
    { title: "Contact & Help", url: "/farmer/contact", icon: HelpCircle },
    { title: "AI Chatbot", url: "/farmer/chatbot", icon: MessageSquare },
  ];

  const dhalariItems = [
    { title: "Post Offers", url: "/dhalari/post-offers", icon: FileText },
    { title: "Farmer Info", url: "/dhalari/farmer-info", icon: User },
    { title: "Help", url: "/dhalari/help", icon: HelpCircle },
    { title: "AI Chatbot", url: "/dhalari/chatbot", icon: MessageSquare },
  ];

  const items = userType === "farmer" ? farmerItems : dhalariItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <Sprout className="w-8 h-8 text-primary" />
          <div>
            <h2 className="font-semibold text-base">FD Network</h2>
            <p className="text-xs text-muted-foreground capitalize">{userType} Portal</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={`link-${item.title.toLowerCase().replace(/ & | /g, '-')}`}>
                    <Link href={item.url}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-muted-foreground hover-elevate active-elevate-2 rounded-lg"
          data-testid="button-logout"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
