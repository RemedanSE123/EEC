"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Eye, Download, Send, DollarSign, FileText, CheckCircle, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data
const initialInvoices = [
  {
    id: "INV-001",
    jobId: "JOB-001",
    customer: "John Smith",
    vehicle: "2020 Toyota Camry",
    date: "2025-01-08",
    dueDate: "2025-01-22",
    subtotal: 245.0,
    tax: 19.6,
    total: 264.6,
    status: "paid",
    paymentMethod: "Credit Card",
  },
  {
    id: "INV-002",
    jobId: "JOB-002",
    customer: "Sarah Johnson",
    vehicle: "2019 Honda Civic",
    date: "2025-01-07",
    dueDate: "2025-01-21",
    subtotal: 580.0,
    tax: 46.4,
    total: 626.4,
    status: "pending",
    paymentMethod: null,
  },
  {
    id: "INV-003",
    jobId: "JOB-003",
    customer: "Michael Brown",
    vehicle: "2021 Ford F-150",
    date: "2025-01-07",
    dueDate: "2025-01-21",
    subtotal: 125.0,
    tax: 10.0,
    total: 135.0,
    status: "paid",
    paymentMethod: "Cash",
  },
  {
    id: "INV-004",
    jobId: "JOB-004",
    customer: "Emily Davis",
    vehicle: "2018 BMW 3 Series",
    date: "2025-01-06",
    dueDate: "2025-01-20",
    subtotal: 320.0,
    tax: 25.6,
    total: 345.6,
    status: "overdue",
    paymentMethod: null,
  },
  {
    id: "INV-005",
    jobId: "JOB-005",
    customer: "David Wilson",
    vehicle: "2022 Tesla Model 3",
    date: "2025-01-08",
    dueDate: "2025-01-22",
    subtotal: 180.0,
    tax: 14.4,
    total: 194.4,
    status: "pending",
    paymentMethod: null,
  },
]

const statusColors = {
  paid: "bg-green-600 hover:bg-green-700",
  pending: "bg-blue-600 hover:bg-blue-700",
  overdue: "bg-red-600 hover:bg-red-700",
}

export default function BillingPage() {
  const [invoices, setInvoices] = useState(initialInvoices)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.jobId.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalRevenue = invoices.filter((i) => i.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
  const pendingAmount = invoices.filter((i) => i.status === "pending").reduce((sum, inv) => sum + inv.total, 0)
  const overdueAmount = invoices.filter((i) => i.status === "overdue").reduce((sum, inv) => sum + inv.total, 0)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Invoices</h1>
          <p className="text-muted-foreground">Manage invoices and track payments</p>
        </div>
      </div>

      {/* Revenue Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">From paid invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">${pendingAmount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {invoices.filter((i) => i.status === "pending").length} invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${overdueAmount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {invoices.filter((i) => i.status === "overdue").length} invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by invoice ID, customer, or job..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="secondary" className="text-sm">
          {filteredInvoices.length} invoices
        </Badge>
      </div>

      {/* Invoices Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Job ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                  No invoices found
                </TableCell>
              </TableRow>
            ) : (
              filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-mono font-semibold">{invoice.id}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{invoice.jobId}</TableCell>
                  <TableCell className="font-medium">{invoice.customer}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{invoice.vehicle}</TableCell>
                  <TableCell className="text-sm">{new Date(invoice.date).toLocaleDateString()}</TableCell>
                  <TableCell className="text-sm">{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                  <TableCell className="font-semibold">${invoice.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[invoice.status as keyof typeof statusColors]}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/dashboard/billing/${invoice.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" title="Download PDF">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Send Email">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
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
