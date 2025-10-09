import type React from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { 
  Search, 
  Bell, 
  MessageSquare, 
  HelpCircle, 
  ChevronDown,
  Sun,
  Moon,
  LogOut,
  User,
  Settings
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Enhanced Navbar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="-ml-2 hover:bg-accent transition-colors" />
            
            {/* Search Bar */}
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search equipment, work orders, reports..."
                className="pl-10 pr-4 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-cyan-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
          

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                    3
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications (3)</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-96 overflow-y-auto">
                  {[
                    { type: "alert", title: "Maintenance Due", message: "Excavator EEC-EX-001 requires service", time: "5 min ago" },
                    { type: "info", title: "New Work Order", message: "Work order #WO-2345 assigned to you", time: "1 hour ago" },
                    { type: "warning", title: "Low Stock Alert", message: "Engine oil stock below minimum", time: "2 hours ago" },
                  ].map((notification, i) => (
                    <DropdownMenuItem key={i} className="flex flex-col items-start p-3 cursor-pointer hover:bg-accent">
                      <div className="flex items-start gap-3 w-full">
                        <div className={`p-1 rounded-full mt-0.5 ${
                          notification.type === 'alert' ? 'bg-red-100 text-red-600' :
                          notification.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                          'bg-cyan-100 text-cyan-600'
                        }`}>
                          <Bell className="h-3 w-3" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-xs text-muted-foreground">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>


            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User Profile - Now with visible name and position */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 border-2 border-cyan-500/20">
                      <AvatarImage src="/avatars/01.png" alt="User" />
                      <AvatarFallback className="bg-gradient-to-br from-cyan-600 to-teal-500 text-white font-semibold">
                        AM
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start text-left">
                      <span className="text-sm font-medium text-foreground">Alemayehu Mekonnen</span>
                      <span className="text-xs text-muted-foreground">Senior Engineer</span>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Alemayehu Mekonnen</p>
                    <p className="text-xs text-muted-foreground">Senior Maintenance Engineer</p>
                    <p className="text-xs text-cyan-600 dark:text-cyan-400">EEC Equipment Division</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                  <User className="h-4 w-4" />
                  <div className="flex flex-col">
                    <span>Profile</span>
                    <span className="text-xs text-muted-foreground">View your profile</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                  <Settings className="h-4 w-4" />
                  <div className="flex flex-col">
                    <span>Settings</span>
                    <span className="text-xs text-muted-foreground">System preferences</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-600">
                  <LogOut className="h-4 w-4" />
                  <div className="flex flex-col">
                    <span>Log out</span>
                    <span className="text-xs text-muted-foreground">Sign out of system</span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-background to-muted/20">
          <div className="container mx-auto p-6">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}