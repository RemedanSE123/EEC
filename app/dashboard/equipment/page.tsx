"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Search,
  Plus,
  Filter,
  Wrench,
  AlertCircle,
  Activity,
  Target,
  RefreshCw,
  Download,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  BarChart3,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  Cell,
  Pie,
  PieChart,
  Line,
  LineChart,
  Area,
  AreaChart,
} from "recharts"

interface Machinery {
  id: number
  type: string
  machine_group: string
  machine_code: string
  plate_no: string
  detail_description: string
  model: string
  chassis_no_serial_no: string
  current_status: string
  location: string
  remark: string
  created_at: string
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 },
}

const ITEMS_PER_PAGE = 15

const CATEGORY_COLORS: Record<string, string> = {
  excavator: "#0ea5e9",
  truck: "#10b981",
  crane: "#f59e0b",
  loader: "#8b5cf6",
  dozer: "#ef4444",
  grader: "#06b6d4",
  roller: "#ec4899",
  forklift: "#14b8a6",
  generator: "#f97316",
  compressor: "#a855f7",
  default: "#64748b",
}

const STATUS_COLORS = {
  operational: "#10b981",
  maintenance: "#f59e0b",
  down: "#ef4444",
}

export default function EquipmentPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [machineryData, setMachineryData] = useState<Machinery[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedEquipment, setSelectedEquipment] = useState<Machinery | null>(null)
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
  const [formData, setFormData] = useState({
    type: "",
    machine_group: "",
    machine_code: "",
    plate_no: "",
    detail_description: "",
    model: "",
    chassis_no_serial_no: "",
    current_status: "",
    location: "",
    remark: "",
  })
  const [stats, setStats] = useState({
    total: 0,
    operational: 0,
    maintenance: 0,
    down: 0,
  })

  useEffect(() => {
    fetchMachineryData()
  }, [])

  const fetchMachineryData = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/machinery")
      const data = await response.json()
      setMachineryData(data)

      const total = data.length
      const operational = data.filter(
        (item: Machinery) =>
          item.current_status?.toLowerCase().includes("operable") ||
          item.current_status?.toLowerCase().includes("operational"),
      ).length
      const maintenance = data.filter((item: Machinery) =>
        item.current_status?.toLowerCase().includes("maintenance"),
      ).length
      const down = data.filter(
        (item: Machinery) =>
          item.current_status?.toLowerCase().includes("down") ||
          item.current_status?.toLowerCase().includes("inactive"),
      ).length

      setStats({ total, operational, maintenance, down })
    } catch (error) {
      console.error("Error fetching machinery data:", error)
    } finally {
      setLoading(false)
    }
  }

 const filteredEquipment = Array.isArray(machineryData)
  ? machineryData.filter((equipment) => {
      const matchesSearch =
        equipment.detail_description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.machine_code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.model?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.plate_no?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.machine_group?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.plate_no?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.chassis_no_serial_no?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.current_status?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        equipment.remark?.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus =
        statusFilter === "all" || equipment.current_status?.toLowerCase().includes(statusFilter.toLowerCase())

      const matchesType =
        typeFilter === "all" || equipment.type?.toLowerCase() === typeFilter.toLowerCase()

      return matchesSearch && matchesStatus && matchesType
    })
  : [] // return empty array if machineryData is not an array

  const totalPages = Math.ceil(filteredEquipment.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedEquipment = filteredEquipment.slice(startIndex, endIndex)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, statusFilter, typeFilter])

  const toggleRowExpansion = (id: number) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedRows(newExpanded)
  }

  const getStatusBadge = (status: string) => {
    const statusLower = status?.toLowerCase() || ""

    if (statusLower.includes("operable") || statusLower.includes("operational")) {
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/25 border-0 font-medium">
          Operational
        </Badge>
      )
    } else if (statusLower.includes("maintenance")) {
      return (
        <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/25 border-0 font-medium">
          Maintenance
        </Badge>
      )
    } else if (statusLower.includes("down") || statusLower.includes("inactive")) {
      return (
        <Badge className="bg-red-500/15 text-red-700 dark:text-red-400 hover:bg-red-500/25 border-0 font-medium">
          Down
        </Badge>
      )
    } else {
      return (
        <Badge variant="outline" className="capitalize font-medium">
          {status || "Unknown"}
        </Badge>
      )
    }
  }

  const equipmentGroupData = machineryData.reduce(
    (acc, equipment) => {
      const group = equipment.machine_group || "Unknown"
      const existing = acc.find((item) => item.group === group)

      if (existing) {
        existing.total++
        if (
          equipment.current_status?.toLowerCase().includes("operable") ||
          equipment.current_status?.toLowerCase().includes("operational")
        ) {
          existing.operational++
        } else if (equipment.current_status?.toLowerCase().includes("maintenance")) {
          existing.maintenance++
        } else {
          existing.down++
        }
      } else {
        acc.push({
          group,
          total: 1,
          operational:
            equipment.current_status?.toLowerCase().includes("operable") ||
            equipment.current_status?.toLowerCase().includes("operational")
              ? 1
              : 0,
          maintenance: equipment.current_status?.toLowerCase().includes("maintenance") ? 1 : 0,
          down:
            equipment.current_status?.toLowerCase().includes("down") ||
            equipment.current_status?.toLowerCase().includes("inactive")
              ? 1
              : 0,
        })
      }

      return acc
    },
    [] as { group: string; total: number; operational: number; maintenance: number; down: number }[],
  )

  const trendData = [
    { month: "Jan", operational: 65, maintenance: 8, down: 5 },
    { month: "Feb", operational: 67, maintenance: 7, down: 4 },
    { month: "Mar", operational: 70, maintenance: 6, down: 2 },
    { month: "Apr", operational: 68, maintenance: 8, down: 2 },
    { month: "May", operational: 72, maintenance: 5, down: 1 },
    { month: "Jun", operational: stats.operational, maintenance: stats.maintenance, down: stats.down },
  ]

  const utilizationData = equipmentGroupData.map((group) => ({
    group: group.group,
    utilization: group.total > 0 ? Math.round((group.operational / group.total) * 100) : 0,
    total: group.total,
  }))

  const statusPieData = [
    { name: "Operational", value: stats.operational, color: STATUS_COLORS.operational },
    { name: "Maintenance", value: stats.maintenance, color: STATUS_COLORS.maintenance },
    { name: "Down", value: stats.down, color: STATUS_COLORS.down },
  ].filter((item) => item.value > 0)

  const utilizationRate = stats.total > 0 ? Math.round((stats.operational / stats.total) * 100) : 0

  const handleExport = () => {
    const csvContent = [
      [
        "Machine Code",
        "Type",
        "Group",
        "Plate No",
        "Description",
        "Model",
        "Serial No",
        "Status",
        "Location",
        "Remark",
      ],
      ...filteredEquipment.map((eq) => [
        eq.machine_code,
        eq.type,
        eq.machine_group,
        eq.plate_no,
        eq.detail_description,
        eq.model,
        eq.chassis_no_serial_no,
        eq.current_status,
        eq.location,
        eq.remark,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell || ""}"`).join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `equipment-export-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const handleAddEquipment = () => {
    console.log("[v0] Adding equipment:", formData)
    setIsAddDialogOpen(false)
    setFormData({
      type: "",
      machine_group: "",
      machine_code: "",
      plate_no: "",
      detail_description: "",
      model: "",
      chassis_no_serial_no: "",
      current_status: "",
      location: "",
      remark: "",
    })
  }

  const handleEditEquipment = () => {
    console.log("[v0] Editing equipment:", selectedEquipment?.id, formData)
    setIsEditDialogOpen(false)
    setSelectedEquipment(null)
  }

  const handleDeleteEquipment = (equipment: Machinery) => {
    if (confirm(`Are you sure you want to delete ${equipment.machine_code}?`)) {
      console.log("[v0] Deleting equipment:", equipment.id)
    }
  }

  const openEditDialog = (equipment: Machinery) => {
    setSelectedEquipment(equipment)
    setFormData({
      type: equipment.type,
      machine_group: equipment.machine_group,
      machine_code: equipment.machine_code,
      plate_no: equipment.plate_no,
      detail_description: equipment.detail_description,
      model: equipment.model,
      chassis_no_serial_no: equipment.chassis_no_serial_no,
      current_status: equipment.current_status,
      location: equipment.location,
      remark: equipment.remark,
    })
    setIsEditDialogOpen(true)
  }

  const getCategoryColor = (type: string) => {
    const typeLower = type?.toLowerCase() || ""
    return CATEGORY_COLORS[typeLower] || CATEGORY_COLORS.default
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-popover-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <div className="w-full p-4 md:p-6 lg:p-8 space-y-6 max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-2"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-1">
                Equipment Management System
              </h1>
              <p className="text-muted-foreground text-sm md:text-base">Real-time machinery monitoring and analytics</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={fetchMachineryData} disabled={loading} size="sm">
                <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button variant="outline" onClick={handleExport} size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button onClick={() => setIsAddDialogOpen(true)} size="sm" className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Add Equipment
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={{ animate: { transition: { staggerChildren: 0.05 } } }}
            initial="initial"
            animate="animate"
            className="grid gap-4 grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                title: "Total Equipment",
                value: stats.total.toString(),
                subtitle: "All locations",
                icon: Target,
                color: "text-blue-600 dark:text-blue-400",
                bg: "bg-blue-500/10 dark:bg-blue-500/20",
              },
              {
                title: "Operational",
                value: stats.operational.toString(),
                subtitle: `${utilizationRate}% utilization`,
                icon: Activity,
                color: "text-emerald-600 dark:text-emerald-400",
                bg: "bg-emerald-500/10 dark:bg-emerald-500/20",
              },
              {
                title: "Maintenance",
                value: stats.maintenance.toString(),
                subtitle: "Scheduled service",
                icon: Wrench,
                color: "text-amber-600 dark:text-amber-400",
                bg: "bg-amber-500/10 dark:bg-amber-500/20",
              },
              {
                title: "Down / Inactive",
                value: stats.down.toString(),
                subtitle: "Needs attention",
                icon: AlertCircle,
                color: "text-red-600 dark:text-red-400",
                bg: "bg-red-500/10 dark:bg-red-500/20",
              },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="border-border/50 hover:border-primary/30 transition-all duration-200 h-full">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                      <div className={`p-2 rounded-lg ${stat.bg}`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl md:text-3xl font-bold text-foreground">{loading ? "..." : stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">{loading ? "Loading..." : stat.subtitle}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

         

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex flex-col gap-4">
                  <div>
                    <CardTitle className="text-lg">Complete Equipment Master List</CardTitle>
                    <CardDescription>
                      {loading
                        ? "Loading equipment..."
                        : `Displaying ${startIndex + 1}-${Math.min(endIndex, filteredEquipment.length)} of ${filteredEquipment.length} equipment records`}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search by code, type, model, location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-full sm:w-[160px]">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="operable">Operational</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="down">Down</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-full sm:w-[160px]">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {Array.from(new Set(machineryData.map((item) => item.type))).map((type) => (
                          <SelectItem key={type} value={type?.toLowerCase()}>
                            {type || "Unknown"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <>
                    <div className="rounded-md border border-border/50">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent bg-muted/30">
                            <TableHead className="w-[40px]"></TableHead>
                            <TableHead className="font-semibold">Code</TableHead>
                            <TableHead className="font-semibold">Type</TableHead>
                            <TableHead className="font-semibold">Group</TableHead>
                            <TableHead className="font-semibold hidden md:table-cell">Description</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="text-right font-semibold">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <AnimatePresence mode="popLayout">
                            {paginatedEquipment.map((equipment, i) => (
                              <>
                                <motion.tr
                                  key={equipment.id}
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ delay: i * 0.02 }}
                                  className="group hover:bg-muted/50 transition-colors"
                                >
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-8 w-8"
                                      onClick={() => toggleRowExpansion(equipment.id)}
                                    >
                                      {expandedRows.has(equipment.id) ? (
                                        <ChevronUp className="h-4 w-4" />
                                      ) : (
                                        <ChevronDown className="h-4 w-4" />
                                      )}
                                    </Button>
                                  </TableCell>
                                  <TableCell className="font-mono text-sm font-medium">
                                    {equipment.machine_code || "N/A"}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className="capitalize border-0 font-medium"
                                      style={{
                                        backgroundColor: `${getCategoryColor(equipment.type)}20`,
                                        color: getCategoryColor(equipment.type),
                                      }}
                                    >
                                      {equipment.type || "Unknown"}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-sm">{equipment.machine_group || "N/A"}</TableCell>
                                  <TableCell className="hidden md:table-cell">
                                    <div className="max-w-[250px] truncate text-sm">
                                      {equipment.detail_description || "No description"}
                                    </div>
                                  </TableCell>
                                  <TableCell>{getStatusBadge(equipment.current_status)}</TableCell>
                                  <TableCell className="text-right">
                                    <div className="flex justify-end gap-1">
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => openEditDialog(equipment)}
                                          >
                                            <Edit className="h-4 w-4" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <p className="text-xs">Edit equipment</p>
                                        </TooltipContent>
                                      </Tooltip>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive hover:text-destructive"
                                            onClick={() => handleDeleteEquipment(equipment)}
                                          >
                                            <Trash2 className="h-4 w-4" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <p className="text-xs">Delete equipment</p>
                                        </TooltipContent>
                                      </Tooltip>
                                    </div>
                                  </TableCell>
                                </motion.tr>
                                {expandedRows.has(equipment.id) && (
                                  <motion.tr
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-muted/30"
                                  >
                                    <TableCell colSpan={7} className="p-4">
                                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Machine Code:</span>
                                          <p className="mt-1 font-mono">{equipment.machine_code || "N/A"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Type:</span>
                                          <p className="mt-1">{equipment.type || "N/A"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Machine Group:</span>
                                          <p className="mt-1">{equipment.machine_group || "N/A"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Plate Number:</span>
                                          <p className="mt-1">{equipment.plate_no || "N/A"}</p>
                                        </div>
                                        <div className="md:col-span-2">
                                          <span className="font-semibold text-muted-foreground">Description:</span>
                                          <p className="mt-1">{equipment.detail_description || "No description"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Model:</span>
                                          <p className="mt-1">{equipment.model || "N/A"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">
                                            Chassis/Serial No:
                                          </span>
                                          <p className="mt-1 font-mono">{equipment.chassis_no_serial_no || "N/A"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Current Status:</span>
                                          <p className="mt-1">{equipment.current_status || "Unknown"}</p>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-muted-foreground">Location:</span>
                                          <p className="mt-1">{equipment.location || "Unknown"}</p>
                                        </div>
                                        <div className="md:col-span-2">
                                          <span className="font-semibold text-muted-foreground">Remark:</span>
                                          <p className="mt-1">{equipment.remark || "No remarks"}</p>
                                        </div>
                                      </div>
                                    </TableCell>
                                  </motion.tr>
                                )}
                              </>
                            ))}
                          </AnimatePresence>
                        </TableBody>
                      </Table>
                    </div>

                    {totalPages > 1 && (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                        <p className="text-sm text-muted-foreground">
                          Page {currentPage} of {totalPages}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                          >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Previous
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                          >
                            Next
                            <ChevronRight className="h-4 w-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                )}
                {!loading && filteredEquipment.length === 0 && (
                  <div className="text-center py-12">
                    <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground mb-4">No equipment found matching your filters</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchQuery("")
                        setStatusFilter("all")
                        setTypeFilter("all")
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add New Equipment</DialogTitle>
            <DialogDescription>Enter the details of the new equipment to add to the system</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Equipment Type *</Label>
                <Input
                  id="type"
                  placeholder="e.g., Excavator"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="machine_group">Machine Group *</Label>
                <Input
                  id="machine_group"
                  placeholder="e.g., Heavy Equipment"
                  value={formData.machine_group}
                  onChange={(e) => setFormData({ ...formData, machine_group: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="machine_code">Machine Code *</Label>
                <Input
                  id="machine_code"
                  placeholder="e.g., EXC-001"
                  value={formData.machine_code}
                  onChange={(e) => setFormData({ ...formData, machine_code: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plate_no">Plate Number</Label>
                <Input
                  id="plate_no"
                  placeholder="e.g., ABC-1234"
                  value={formData.plate_no}
                  onChange={(e) => setFormData({ ...formData, plate_no: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="detail_description">Description *</Label>
              <Textarea
                id="detail_description"
                placeholder="Detailed description of the equipment"
                value={formData.detail_description}
                onChange={(e) => setFormData({ ...formData, detail_description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  placeholder="e.g., CAT 320D"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="chassis_no_serial_no">Serial Number</Label>
                <Input
                  id="chassis_no_serial_no"
                  placeholder="e.g., SN123456789"
                  value={formData.chassis_no_serial_no}
                  onChange={(e) => setFormData({ ...formData, chassis_no_serial_no: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="current_status">Current Status *</Label>
                <Select
                  value={formData.current_status}
                  onValueChange={(value) => setFormData({ ...formData, current_status: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                    <SelectItem value="Down">Down</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Site A"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="remark">Remarks</Label>
              <Textarea
                id="remark"
                placeholder="Additional notes or remarks"
                value={formData.remark}
                onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEquipment} className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Add Equipment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit Equipment</DialogTitle>
            <DialogDescription>Update the equipment details</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type">Equipment Type *</Label>
                <Input
                  id="edit-type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-machine_group">Machine Group *</Label>
                <Input
                  id="edit-machine_group"
                  value={formData.machine_group}
                  onChange={(e) => setFormData({ ...formData, machine_group: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-machine_code">Machine Code *</Label>
                <Input
                  id="edit-machine_code"
                  value={formData.machine_code}
                  onChange={(e) => setFormData({ ...formData, machine_code: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-plate_no">Plate Number</Label>
                <Input
                  id="edit-plate_no"
                  value={formData.plate_no}
                  onChange={(e) => setFormData({ ...formData, plate_no: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-detail_description">Description *</Label>
              <Textarea
                id="edit-detail_description"
                value={formData.detail_description}
                onChange={(e) => setFormData({ ...formData, detail_description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-model">Model</Label>
                <Input
                  id="edit-model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-chassis_no_serial_no">Serial Number</Label>
                <Input
                  id="edit-chassis_no_serial_no"
                  value={formData.chassis_no_serial_no}
                  onChange={(e) => setFormData({ ...formData, chassis_no_serial_no: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-current_status">Current Status *</Label>
                <Select
                  value={formData.current_status}
                  onValueChange={(value) => setFormData({ ...formData, current_status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                    <SelectItem value="Down">Down</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-location">Location *</Label>
                <Input
                  id="edit-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-remark">Remarks</Label>
              <Textarea
                id="edit-remark"
                value={formData.remark}
                onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditEquipment} className="bg-primary hover:bg-primary/90">
              <Edit className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  )
}
