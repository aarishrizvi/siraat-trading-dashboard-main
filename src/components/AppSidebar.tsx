import { LayoutDashboard, FileSpreadsheet, FlaskConical, Settings, ShieldCheck } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "CSV Analyzer", url: "/csv-analyzer", icon: FileSpreadsheet },
  { title: "Strategy Lab", url: "/strategy-lab", icon: FlaskConical },
  { title: "Bot Settings", url: "/bot-settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 py-4">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-mono font-bold text-sm">S</span>
                </div>
                <span className="font-mono font-bold text-foreground tracking-wider text-sm">SIRAAT</span>
              </div>
            )}
            {collapsed && (
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center mx-auto">
                <span className="text-primary-foreground font-mono font-bold text-sm">S</span>
              </div>
            )}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="hover:bg-accent"
                      activeClassName="bg-accent text-primary font-medium"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span className="ml-2">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        {!collapsed && (
          <div className="shariah-notice">
            <div className="flex items-center gap-1.5 mb-1">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span className="font-semibold text-primary">Shariah Compliant</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Spot Trading only. Margin, Futures & Leverage disabled.
            </p>
          </div>
        )}
        {collapsed && (
          <div className="flex justify-center">
            <ShieldCheck className="h-4 w-4 text-primary" />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
