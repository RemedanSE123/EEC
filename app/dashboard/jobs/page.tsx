"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Eye, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data
const initialJobs = [
  {
    id: "JOB-001",
    customer: "John Smith",
    vehicle: "2020 Toyota Camry",
    licensePlate: "ABC-1234",
    status: "in-progress",
    mechanic: "Mike Johnson",
    services: ["Oil Change", "Brake Inspection"],
    createdDate: "2025-01-08",
    estimatedCompletion: "2025-01-08",
    priority: "normal",
  },
  {
    id: "JOB-002",
    customer: "Sarah Johnson",
    vehicle: "2019 Honda Civic",
    licensePlate: "XYZ-5678",
    status: "awaiting-parts",
    mechanic: "Tom Anderson",
    services: ["Transmission Repair", "Fluid Change"],
    createdDate: "2025-01-07",
    estimatedCompletion: "2025-01-10",
    priority: "high",
  },
  {
    id: "JOB-003",
    customer: "Michael Brown",
    vehicle: "2021 Ford F-150",
    licensePlate: "GHI-3456",
    status: "completed",
    mechanic: "Mike Johnson",
    services: ["Tire Rotation", "Alignment"],
    createdDate: "2025-01-07",
    estimatedCompletion: "2025-01-07",
    priority: "normal",
  },
  {
    id: "JOB-004",
    customer: "Emily Davis",
    vehicle: "2018 BMW 3 Series",
    licensePlate: "JKL-7890",
    status: "checked-in",
    mechanic: "Not Assigned",
    services: ["Engine Diagnostic"],
    createdDate: "2025-01-08",
    estimatedCompletion: "2025-01-09",
    priority: "normal",
  },
  {
    id: "JOB-005",
    customer: "David Wilson",
    vehicle: "2022 Tesla Model 3",
    licensePlate: "MNO-2345",
    status: "in-progress",
    mechanic: "Tom Anderson",
    services: ["Battery Check", "Software Update"],
    createdDate: "2025-01-08",
    estimatedCompletion: "2025-01-08",
    priority: "low",
  },
]

const statusColors = {
  "checked-in": "bg-gray-500 hover:bg-gray-600",
  "in-progress": "bg-blue-600 hover:bg-blue-700",
  "awaiting-parts": "bg-orange-600 hover:bg-orange-700",
  completed: "bg-green-600 hover:bg-green-700",
}

const priorityColors = {
  low: "border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300",
  normal: "border-blue-300 text-blue-700 dark:border-blue-600 dark:text-blue-300",
  high: "border-red-300 text-red-700 dark:border-red-600 dark:text-red-300",
}

export default function JobsPage() {
  const [jobs, setJobs] = useState(initialJobs)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.licensePlate.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || job.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Work Orders</h1>
          <p className="text-muted-foreground">Manage and track all service jobs</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/jobs/new">
            <Plus className="mr-2 h-4 w-4" />
            Create Job
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by job ID, customer, vehicle, or plate..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="checked-in">Checked In</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="awaiting-parts">Awaiting Parts</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="secondary" className="text-sm">
          {filteredJobs.length} jobs
        </Badge>
      </div>

      {/* Status Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold">{jobs.filter((j) => j.status === "checked-in").length}</div>
          <p className="text-sm text-muted-foreground">Checked In</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-600">
            {jobs.filter((j) => j.status === "in-progress").length}
          </div>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-orange-600">
            {jobs.filter((j) => j.status === "awaiting-parts").length}
          </div>
          <p className="text-sm text-muted-foreground">Awaiting Parts</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">{jobs.filter((j) => j.status === "completed").length}</div>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Mechanic</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Est. Completion</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredJobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                  No jobs found
                </TableCell>
              </TableRow>
            ) : (
              filteredJobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-mono font-semibold">{job.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{job.customer}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{job.vehicle}</p>
                      <p className="text-xs text-muted-foreground">{job.licensePlate}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {job.services.slice(0, 2).map((service, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                      {job.services.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{job.services.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{job.mechanic}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[job.status as keyof typeof statusColors]}>
                      {job.status.replace("-", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={priorityColors[job.priority as keyof typeof priorityColors]}>
                      {job.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(job.estimatedCompletion).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/dashboard/jobs/${job.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
