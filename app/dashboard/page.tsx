import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  Truck,
  ClipboardList,
  Package,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
  Calendar,
  BarChart3,
  Download,
  Eye,
  Wrench,
  Battery,
  Fuel,
  Gauge,
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

// Mock data for charts - in real app, you'd use Recharts/Chart.js
const PerformanceChart = () => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <span>Mon</span>
      <span>Tue</span>
      <span>Wed</span>
      <span>Thu</span>
      <span>Fri</span>
      <span>Sat</span>
      <span>Sun</span>
    </div>
    <div className="flex items-end justify-between h-8 gap-1">
      {[65, 45, 75, 35, 55, 85, 40].map((height, i) => (
        <div
          key={i}
          className="flex-1 bg-gradient-to-t from-blue-500 to-blue-600 rounded-t transition-all hover:from-blue-400 hover:to-blue-500 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-500 dark:hover:to-blue-600"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  </div>
)

const EquipmentHealthChart = () => (
  <div className="relative h-8 bg-secondary rounded-full overflow-hidden">
    <div className="absolute inset-0 flex">
      <div className="h-full bg-green-500" style={{ width: "75%" }} />
      <div className="h-full bg-yellow-500" style={{ width: "15%" }} />
      <div className="h-full bg-red-500" style={{ width: "10%" }} />
    </div>
    <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
      75% Healthy
    </div>
  </div>
)

const RadialProgress = ({ value, label }: { value: number; label: string }) => (
  <div className="relative w-16 h-16">
    <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="currentColor"
        strokeWidth="8"
        fill="none"
        className="text-gray-200 dark:text-gray-700"
      />
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="currentColor"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={251.2}
        strokeDashoffset={251.2 - (value / 100) * 251.2}
        className="text-blue-600 dark:text-blue-400"
      />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-sm font-bold">{value}%</span>
    </div>
    <div className="absolute -bottom-6 left-0 right-0 text-xs text-center text-muted-foreground">
      {label}
    </div>
  </div>
)

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Equipment",
      value: "156",
      icon: Truck,
      change: "+12%",
      changeType: "positive" as const,
      description: "From last month",
    },
    {
      title: "Active Work Orders",
      value: "24",
      icon: ClipboardList,
      change: "8",
      changeType: "neutral" as const,
      description: "In progress",
    },
    {
      title: "Maintenance Cost",
      value: "$45,230",
      icon: DollarSign,
      change: "+18%",
      changeType: "positive" as const,
      description: "From last month",
    },
    {
      title: "Low Stock Items",
      value: "7",
      icon: Package,
      change: "Needs attention",
      changeType: "negative" as const,
      description: "Require reordering",
    },
  ]

  const recentWorkOrders = [
    {
      id: "WO-001",
      equipment: "Excavator EPC-202",
      type: "Preventive Maintenance",
      status: "in-progress",
      priority: "high",
      time: "2 hours ago",
      technician: "John Smith",
    },
    {
      id: "WO-002",
      equipment: "Generator GEN-015",
      type: "Corrective Maintenance",
      status: "awaiting-parts",
      priority: "medium",
      time: "4 hours ago",
      technician: "Sarah Johnson",
    },
    {
      id: "WO-003",
      equipment: "Crane CRN-008",
      type: "Emergency Repair",
      status: "completed",
      priority: "high",
      time: "5 hours ago",
      technician: "Michael Brown",
    },
    {
      id: "WO-004",
      equipment: "Bulldozer BLD-012",
      type: "Scheduled Service",
      status: "scheduled",
      priority: "low",
      time: "6 hours ago",
      technician: "Emily Davis",
    },
    {
      id: "WO-005",
      equipment: "Concrete Mixer MXR-024",
      type: "Preventive Maintenance",
      status: "in-progress",
      priority: "medium",
      time: "7 hours ago",
      technician: "David Wilson",
    },
  ]

  const quickActions = [
    { title: "Create Work Order", icon: ClipboardList, href: "/work-orders/new", color: "blue" },
    { title: "Add Equipment", icon: Truck, href: "/equipment/new", color: "green" },
    { title: "Manage Inventory", icon: Package, href: "/inventory", color: "purple" },
    { title: "Schedule PM", icon: Calendar, href: "/preventive-maintenance/schedule", color: "orange" },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your maintenance overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button asChild>
            <Link href="/work-orders/new">
              <Plus className="mr-2 h-4 w-4" />
              New Work Order
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs">
                <span
                  className={
                    stat.changeType === "positive"
                      ? "text-green-600"
                      : stat.changeType === "negative"
                        ? "text-orange-600"
                        : "text-blue-600"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-muted-foreground">{stat.description}</span>
              </div>
            </CardContent>
            {/* Gradient accent */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                stat.changeType === "positive"
                  ? "from-green-500 to-green-600"
                  : stat.changeType === "negative"
                    ? "from-orange-500 to-orange-600"
                    : "from-blue-500 to-blue-600"
              }`}
            />
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance Metrics */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Weekly maintenance performance metrics</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Line Chart Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold">Performance Trend</h4>
                  <p className="text-xs text-muted-foreground">Weekly efficiency trend</p>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +5.2% vs last week
                </Badge>
              </div>
              
              {/* Line Chart Container */}
              <div className="relative h-32 bg-gradient-to-br from-muted/20 to-background rounded-lg border p-4">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lineFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgb(59 130 246)" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="rgb(59 130 246)" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  
                  {/* Area fill */}
                  <path
                    d="M 0,35 L 16.66,48 L 33.33,20 L 50,35 L 66.66,8 L 83.33,45 L 100,35 L 100,100 L 0,100 Z"
                    fill="url(#lineFill)"
                  />
                  
                  {/* Main line */}
                  <path
                    d="M 0,35 L 16.66,48 L 33.33,20 L 50,35 L 66.66,8 L 83.33,45 L 100,35"
                    stroke="rgb(59 130 246)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  
                  {/* Data points */}
                  <circle cx="0" cy="35" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="16.66" cy="48" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="33.33" cy="20" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="50" cy="35" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="66.66" cy="8" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="83.33" cy="45" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                  <circle cx="100" cy="35" r="2" fill="rgb(59 130 246)" stroke="white" strokeWidth="1" />
                </svg>
                
                {/* Day labels */}
                <div className="absolute bottom-2 left-0 right-0 flex justify-between text-xs text-muted-foreground px-4">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
              </div>
            </div>

         

            {/* Performance indicators */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="text-lg font-bold text-blue-600">78%</div>
                <div className="text-xs text-muted-foreground">Avg. Efficiency</div>
              </div>
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="text-lg font-bold text-green-600">92%</div>
                <div className="text-xs text-muted-foreground">Peak Performance</div>
              </div>
              <div className="text-center p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <div className="text-lg font-bold text-orange-600">65%</div>
                <div className="text-xs text-muted-foreground">Lowest Point</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Equipment Health */}
        <Card>
          <CardHeader>
            <CardTitle>Equipment Health</CardTitle>
            <CardDescription>Overall asset condition</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <EquipmentHealthChart />
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Operational</span>
                <span className="font-medium">142 units</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Under Maintenance</span>
                <span className="font-medium text-yellow-600">14 units</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Critical</span>
                <span className="font-medium text-red-600">3 units</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-around">
                <RadialProgress value={88} label="PM" />
                <RadialProgress value={76} label="Uptime" />
                <RadialProgress value={92} label="Quality" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Work Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Work Orders</CardTitle>
            <CardDescription>Latest maintenance activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentWorkOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      order.priority === "high" ? "bg-red-100 dark:bg-red-900/20" :
                      order.priority === "medium" ? "bg-yellow-100 dark:bg-yellow-900/20" :
                      "bg-blue-100 dark:bg-blue-900/20"
                    }`}>
                      <Wrench className={`h-4 w-4 ${
                        order.priority === "high" ? "text-red-600" :
                        order.priority === "medium" ? "text-yellow-600" :
                        "text-blue-600"
                      }`} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{order.equipment}</p>
                        <Badge variant="outline" className="text-xs">
                          {order.id}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{order.type} • {order.technician}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{order.time}</span>
                    {order.status === "completed" && (
                      <Badge className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Done
                      </Badge>
                    )}
                    {order.status === "in-progress" && (
                      <Badge className="bg-blue-600 hover:bg-blue-700">
                        <Clock className="mr-1 h-3 w-3" />
                        In Progress
                      </Badge>
                    )}
                    {order.status === "awaiting-parts" && (
                      <Badge className="bg-orange-600 hover:bg-orange-700">
                        <Package className="mr-1 h-3 w-3" />
                        Awaiting Parts
                      </Badge>
                    )}
                    {order.status === "scheduled" && (
                      <Badge variant="secondary">
                        <Calendar className="mr-1 h-3 w-3" />
                        Scheduled
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/work-orders">View All Work Orders</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions & Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                className="w-full justify-start bg-transparent hover:bg-muted/50 transition-all duration-200"
                variant="outline"
                asChild
              >
                <Link href={action.href}>
                  <action.icon className={`mr-3 h-4 w-4 ${
                    action.color === "blue" ? "text-blue-600" :
                    action.color === "green" ? "text-green-600" :
                    action.color === "purple" ? "text-purple-600" :
                    "text-orange-600"
                  }`} />
                  {action.title}
                </Link>
              </Button>
            ))}

            <div className="pt-4 border-t space-y-3">
              <h4 className="text-sm font-semibold mb-3">System Alerts</h4>
              
              <div className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-orange-900 dark:text-orange-100">Critical Maintenance</p>
                  <p className="text-xs text-orange-700 dark:text-orange-300">3 equipment require immediate attention</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-blue-900 dark:text-blue-100">Performance Improved</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">MTBF increased by 12% this month</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                <Package className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-red-900 dark:text-red-100">Stock Shortage</p>
                  <p className="text-xs text-red-700 dark:text-red-300">7 items below minimum stock level</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}