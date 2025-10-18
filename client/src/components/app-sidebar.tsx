import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  TrendingUp,
  FileText,
  Settings,
  MessageSquare,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    roles: ["admin", "manager", "staff"],
  },
  {
    title: "Inventory",
    url: "/inventory",
    icon: Package,
    roles: ["admin", "manager", "staff"],
  },
  {
    title: "Suppliers",
    url: "/suppliers",
    icon: Users,
    roles: ["admin", "manager"],
  },
  {
    title: "Sales",
    url: "/sales",
    icon: ShoppingCart,
    roles: ["admin", "manager", "staff"],
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: TrendingUp,
    roles: ["admin", "manager"],
  },
  {
    title: "Purchase Orders",
    url: "/purchase-orders",
    icon: FileText,
    roles: ["admin", "manager"],
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  const userRole = (user as any)?.role || "staff";
  const filteredItems = menuItems.filter((item) =>
    item.roles.includes(userRole)
  );

  const getInitials = () => {
    if (!user) return "U";
    const firstName = (user as any).firstName || "";
    const lastName = (user as any).lastName || "";
    if (firstName && lastName) {
      return `${firstName[0]}${lastName[0]}`.toUpperCase();
    }
    if (firstName) return firstName[0].toUpperCase();
    if ((user as any).email) return (user as any).email[0].toUpperCase();
    return "U";
  };

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-sidebar-foreground">SmartStock</h1>
            <p className="text-xs text-muted-foreground">Inventory AI</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} data-testid={`nav-${item.url.slice(1) || 'dashboard'}`}>
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>AI Assistant</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/ai-chat"} data-testid="nav-ai-chat">
                  <Link href="/ai-chat">
                    <MessageSquare className="h-4 w-4" />
                    <span>AI Chat</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={(user as any)?.profileImageUrl} alt="User avatar" />
            <AvatarFallback>{getInitials()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {(user as any)?.firstName || (user as any)?.email || "User"}
            </p>
            <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
          </div>
          <Link href="/settings">
            <button className="hover-elevate active-elevate-2 rounded-md p-2" data-testid="button-settings">
              <Settings className="h-4 w-4 text-sidebar-foreground" />
            </button>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
