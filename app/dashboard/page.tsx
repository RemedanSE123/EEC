import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  Car,
  ClipboardList,
  Package,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/jobs/new">
            <Plus className="mr-2 h-4 w-4" />
            New Job
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-blue-600">8</span> in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue (Month)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,230</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-orange-600">Needs attention</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Jobs */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Jobs</CardTitle>
            <CardDescription>Latest work orders and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: "JOB-001",
                  customer: "John Smith",
                  vehicle: "2020 Toyota Camry",
                  status: "in-progress",
                  time: "2 hours ago",
                },
                {
                  id: "JOB-002",
                  customer: "Sarah Johnson",
                  vehicle: "2019 Honda Civic",
                  status: "awaiting-parts",
                  time: "4 hours ago",
                },
                {
                  id: "JOB-003",
                  customer: "Michael Brown",
                  vehicle: "2021 Ford F-150",
                  status: "completed",
                  time: "5 hours ago",
                },
                {
                  id: "JOB-004",
                  customer: "Emily Davis",
                  vehicle: "2018 BMW 3 Series",
                  status: "checked-in",
                  time: "6 hours ago",
                },
                {
                  id: "JOB-005",
                  customer: "David Wilson",
                  vehicle: "2022 Tesla Model 3",
                  status: "in-progress",
                  time: "7 hours ago",
                },
              ].map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium leading-none">{job.customer}</p>
                      <Badge variant="outline" className="text-xs">
                        {job.id}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{job.vehicle}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{job.time}</span>
                    {job.status === "completed" && (
                      <Badge className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Completed
                      </Badge>
                    )}
                    {job.status === "in-progress" && (
                      <Badge className="bg-blue-600 hover:bg-blue-700">
                        <Clock className="mr-1 h-3 w-3" />
                        In Progress
                      </Badge>
                    )}
                    {job.status === "awaiting-parts" && (
                      <Badge className="bg-orange-600 hover:bg-orange-700">
                        <AlertCircle className="mr-1 h-3 w-3" />
                        Awaiting Parts
                      </Badge>
                    )}
                    {job.status === "checked-in" && <Badge variant="secondary">Checked In</Badge>}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/dashboard/jobs">View All Jobs</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions & Alerts */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
              <Link href="/dashboard/customers">
                <Users className="mr-2 h-4 w-4" />
                Add New Customer
              </Link>
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
              <Link href="/dashboard/vehicles">
                <Car className="mr-2 h-4 w-4" />
                Register Vehicle
              </Link>
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
              <Link href="/dashboard/jobs/new">
                <ClipboardList className="mr-2 h-4 w-4" />
                Create Work Order
              </Link>
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
              <Link href="/dashboard/inventory">
                <Package className="mr-2 h-4 w-4" />
                Manage Inventory
              </Link>
            </Button>

            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold mb-3">Alerts</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-900">
                  <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-orange-900 dark:text-orange-100">Low Stock Alert</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">7 items need reordering</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
                  <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-blue-900 dark:text-blue-100">Revenue Up</p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">18% increase this month</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Jobs Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">156</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
            <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "78%" }} />
            </div>
            <p className="text-xs text-muted-foreground mt-2">78% of monthly target</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Average Job Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3.2 hrs</div>
            <p className="text-xs text-muted-foreground mt-1">Per job</p>
            <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-green-600" style={{ width: "65%" }} />
            </div>
            <p className="text-xs text-green-600 mt-2">15% faster than last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground mt-1">Based on 124 reviews</p>
            <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-green-600" style={{ width: "98%" }} />
            </div>
            <p className="text-xs text-green-600 mt-2">Excellent rating</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
