"use client"
import {
  LayoutDashboard,
  Users,
  Truck,
  ClipboardList,
  Package,
  Receipt,
  BarChart3,
  Settings,
  ChevronRight,
  Wrench,
  FileText,
  Building,
  Warehouse,
  Calendar,
  Shield,
  Database,
  AlertTriangle,
  TrendingUp,
  Cog,
  HardHat,
  Gauge,
  Fuel,
  Battery,
  Thermometer,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Badge } from "@/components/ui/badge"

type MenuSubItem = {
  title: string
  url: string
}

type MenuItem = {
  title: string
  url: string
  icon?: React.ElementType
  badge?: string
  items?: MenuSubItem[]
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    badge: "Live",
  },
  {
    title: "Equipment Management",
    url: "/dashboard/equipment",
    icon: Truck,
    items: [
      {
        title: "All Equipment",
        url: "/dashboard/machinery",
      },
      {
        title: "Equipment Register",
        url: "/dashboard/equipment/register",
      },
      {
        title: "Status Tracking",
        url: "/dashboard/equipment/status",
      },
      {
        title: "Maintenance History",
        url: "/dashboard/equipment/history",
      },
    ],
  },
  {
    title: "Work Orders",
    url: "/dashboard/work-orders",
    icon: ClipboardList,
    items: [
      {
        title: "All Work Orders",
        url: "/dashboard/work-orders",
      },
      {
        title: "Create Work Order",
        url: "/dashboard/work-orders/new",
      },
      {
        title: "Maintenance Requests",
        url: "/dashboard/work-orders/requests",
      },
      {
        title: "In Progress",
        url: "/dashboard/work-orders?status=in-progress",
      },
      {
        title: "Completed",
        url: "/dashboard/work-orders?status=completed",
      },
    ],
  },
  // Add this to your menuItems array after the existing items
{
  title: "Maintenance Forms",
  url: "/dashboard/forms",
  icon: FileText,
  items: [
    {
      title: "Maintenance Request Form",
      url: "/dashboard/forms/maintenance-request",
    },
    {
      title: "Maintenance Job Order",
      url: "/dashboard/forms/job-order",
    },
    {
      title: "Technician Time Sheet",
      url: "/dashboard/forms/technician-timesheet",
    },
    {
      title: "Technician Service Report",
      url: "/dashboard/forms/technician-report",
    },
  ],
},
  {
    title: "Inventory & Parts",
    url: "/dashboard/inventory",
    icon: Package,
    items: [
      {
        title: "Parts Catalog",
        url: "/dashboard/inventory",
      },
      {
        title: "Stock Management",
        url: "/dashboard/inventory/stock",
      },
      {
        title: "Purchase Requests",
        url: "/dashboard/inventory/purchases",
      },
      {
        title: "Suppliers",
        url: "/dashboard/inventory/suppliers",
      },
    ],
  },
  {
    title: "Analytics & Reports",
    url: "/dashboard/analytics",
    icon: BarChart3,
    items: [
      {
        title: "KPI Dashboard",
        url: "/dashboard/analytics",
      },
      {
        title: "Performance Reports",
        url: "/dashboard/analytics/reports",
      },
      {
        title: "Cost Analysis",
        url: "/dashboard/analytics/costs",
      },
      {
        title: "Equipment Health",
        url: "/dashboard/analytics/health",
      },
    ],
  },
  {
    title: "Vendor Management",
    url: "/dashboard/vendors",
    icon: Building,
  },
  {
    title: "User Management",
    url: "/dashboard/users",
    icon: Users,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r-0 bg-gradient-to-b from-background to-muted/20">
      <SidebarHeader className="border-b border-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="bg-transparent hover:bg-sidebar-accent">
              <Link href="/dashboard">
                     <div className="relative">
                <Image
                  src="/lo.png"
                  alt="EEC Logo"
                  width={40}
                  height={40}
                  className="object-contain" // ensures the logo fills the space correctly
                />
              </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-bold text-foreground">Ethiopia Engineering </span>
                  <span className="text-xs text-muted-foreground">Corporation</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Core Modules
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url || pathname.startsWith(item.url + "/")

                if (item.items) {
                  return (
                    <Collapsible key={item.title} asChild defaultOpen={pathname.startsWith(item.url)}>
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton 
                            tooltip={item.title}
                            isActive={isActive}
                            className="group/data hover:bg-sidebar-accent transition-all duration-200"
                          >
                            {item.icon && <item.icon className="size-4" />}
                            <span>{item.title}</span>
                            {item.badge && (
                              <Badge variant="secondary" className="ml-auto bg-green-100 text-green-700 hover:bg-green-200 text-xs">
                                {item.badge}
                              </Badge>
                            )}
                            <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 text-muted-foreground" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-1">
                          <SidebarMenuSub>
                            {item.items.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton 
                                  asChild 
                                  isActive={pathname === subItem.url}
                                  className="text-sm hover:bg-sidebar-accent/50 transition-colors"
                                >
                                  <Link href={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  )
                }

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      tooltip={item.title} 
                      isActive={isActive}
                      className="hover:bg-sidebar-accent transition-all duration-200"
                    >
                      <Link href={item.url}>
                        {item.icon && <item.icon className="size-4" />}
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge variant="secondary" className="ml-auto bg-green-100 text-green-700 hover:bg-green-200 text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Stats Section */}
        <SidebarGroup className="mt-8">
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Stats
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="space-y-3 p-3 bg-sidebar-accent/30 rounded-lg border border-border/50">
              {[
                { label: "Operational", value: "142", color: "text-green-600" },
                { label: "Under Maintenance", value: "14", color: "text-amber-600" },
                { label: "Availability", value: "91%", color: "text-cyan-600" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{stat.label}</span>
                  <span className={`font-semibold ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-border/50 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              tooltip="Settings"
              className="hover:bg-sidebar-accent transition-colors"
            >
              <Link href="/dashboard/settings">
                <Settings className="size-4" />
                <span>System Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}