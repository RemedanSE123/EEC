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
  UserCog,
  ShieldCheck,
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
import { UserData } from "@/types"
// import { UserData } from "@/../types"  
type MenuSubItem = {
  title: string
  url: string
  roles?: string[] // Roles that can access this item
}

type MenuItem = {
  title: string
  url: string
  icon?: React.ElementType
  badge?: string
  items?: MenuSubItem[]
  roles?: string[] // Roles that can access this item
}


// Define menu items with role-based access
const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    badge: "Live",
    roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
  },
  {
    title: "Equipment Management",
    url: "/dashboard/equipment",
    icon: Truck,
  roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper'],
    items: [
      {
        title: "All Equipment",
        url: "/dashboard/machinery",
        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
      {
        title: "Equipment Register",
        url: "/dashboard/machinery/add",
        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
      {
        title: "Equipment Update",
        url: "/dashboard/machinery/edit/1",
       roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
    ],
  },
  // Add this to your menuItems array in app-sidebar.tsx
{
  title: "Maintenance History",
  url: "/dashboard/mhistory",
  icon: FileText,
  roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
},
//   {
//     title: "Work Orders",
//     url: "/dashboard/work-orders",
//     icon: ClipboardList,
//     roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper'],
//     items: [
//       {
//         title: "All Work Orders",
//         url: "/dashboard/work-orders",
//         roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
//       },
//       {
//         title: "Create Work Order",
//         url: "/dashboard/work-orders/new",
//        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
//       },
//       {
//         title: "Maintenance Requests",
//         url: "/dashboard/work-orders/requests",
//        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
//       },
//       {
//         title: "In Progress",
//         url: "/dashboard/work-orders?status=in-progress",
//        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
//       },
//       {
//         title: "Completed",
//         url: "/dashboard/work-orders?status=completed",
//         roles: ['admin', 'manager', 'engineer', 'technician']
//       },
//     ],
//   },
  {
    title: "Maintenance Forms",
    url: "/dashboard/forms",
    icon: FileText,
    roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper'],
    items: [
      {
        title: "Maintenance Request Form",
        url: "/dashboard/forms/maintenance-request",
       roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
      {
        title: "Maintenance Job Order",
        url: "/dashboard/forms/job-order",
        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
      {
        title: "Technician Time Sheet",
        url: "/dashboard/forms/technician-timesheet",
        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
      {
        title: "Technician Service Report",
        url: "/dashboard/forms/technician-report",
        roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
      },
    ],
  },
  // {
  //   title: "Inventory & Parts",
  //   url: "/dashboard/inventory",
  //   icon: Package,
  //  roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper'],
  //   items: [
  //     {
  //       title: "Parts Catalog",
  //       url: "/dashboard/inventory",
  //      roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
  //     },
  //     {
  //       title: "Stock Management",
  //       url: "/dashboard/inventory/stock",
  //       roles: ['admin', 'manager', 'storekeeper']
  //     },
  //     {
  //       title: "Purchase Requests",
  //       url: "/dashboard/inventory/purchases",
  //       roles: ['admin', 'manager', 'engineer']
  //     },
  //     {
  //       title: "Suppliers",
  //       url: "/dashboard/inventory/suppliers",
  //       roles: ['admin', 'manager']
  //     },
  //   ],
  // },
  // {
  //   title: "Analytics & Reports",
  //   url: "/dashboard/analytics",
  //   icon: BarChart3,
  //   roles: ['admin', 'manager', 'engineer'],
  //   items: [
  //     {
  //       title: "KPI Dashboard",
  //       url: "/dashboard/analytics",
  //       roles: ['admin', 'manager', 'engineer']
  //     },
  //     {
  //       title: "Performance Reports",
  //       url: "/dashboard/analytics/reports",
  //       roles: ['admin', 'manager', 'engineer']
  //     },
  //     {
  //       title: "Cost Analysis",
  //       url: "/dashboard/analytics/costs",
  //       roles: ['admin', 'manager']
  //     },
  //     {
  //       title: "Equipment Health",
  //       url: "/dashboard/analytics/health",
  //       roles: ['admin', 'manager', 'engineer']
  //     },
  //   ],
  // },
  // {
  //   title: "Vendor Management",
  //   url: "/dashboard/vendors",
  //   icon: Building,
  //   roles: ['admin', 'manager']
  // },
  // Admin only section
  // {
  //   title: "Administration",
  //  url: "/dashboard/admin/reference-data",
  //   icon: ShieldCheck,
  //   roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper'],
  //   items: [
  //     {
  //       title: "User Management",
  //       url: "/dashboard/admin/reference-data",
  //      roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
  //     },
  //     {
  //       title: "System Settings",
  //         url: "/dashboard/admin/users",
  //    roles: ['admin', 'manager', 'engineer', 'technician', 'operator', 'storekeeper']
  //     },
    
  //   ],
  // },
]

// Helper function to check if user has access to menu item
const hasAccess = (userRole: string, allowedRoles?: string[]) => {
  if (!allowedRoles) return true
  return allowedRoles.includes(userRole)
}

interface AppSidebarProps {
  user?: UserData | null
}

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname()
  const userRole = user?.role || 'operator'

  // Filter menu items based on user role
  const filteredMenuItems = menuItems.filter(item => hasAccess(userRole, item.roles))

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
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-bold text-foreground">Ethiopia Engineering </span>
                  <span className="text-xs text-muted-foreground">Corporation</span>
                  {user && (
                    <span className="text-xs text-cyan-600 font-medium capitalize">
                      {user.role}
                    </span>
                  )}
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
              {filteredMenuItems.map((item) => {
                const isActive = pathname === item.url || pathname.startsWith(item.url + "/")

                // Filter sub-items based on user role
                const filteredSubItems = item.items?.filter(subItem => 
                  hasAccess(userRole, subItem.roles)
                )

                if (filteredSubItems && filteredSubItems.length > 0) {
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
                            {filteredSubItems.map((subItem) => (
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

        {/* User Info Section */}
        {user && (
          <SidebarGroup className="mt-6">
            <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              User Profile
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="space-y-3 p-3 bg-sidebar-accent/30 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-600 to-teal-500 flex items-center justify-center text-white text-sm font-semibold">
                    {user.first_name[0]}{user.last_name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {user.first_name} {user.last_name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>
                {user.department && (
                  <div className="text-xs text-muted-foreground">
                    Dept: {user.department.name}
                  </div>
                )}
                {user.position && (
                  <div className="text-xs text-muted-foreground">
                    Position: {user.position.title}
                  </div>
                )}
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Quick Stats Section - Only show for certain roles */}
        {(userRole === 'admin' || userRole === 'manager' || userRole === 'engineer') && (
          <SidebarGroup className="mt-6">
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
        )}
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
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}