"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown, ChevronUp, Edit, Trash2, Truck, Wrench, AlertTriangle, Search, Filter, Download, Calendar, History, FileText, MapPin, Barcode, Settings, RefreshCw, Plus, Users, Gauge } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface MachineryData {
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
  image_path: string
  created_at: string
}

interface MachineryKPI {
  total_machines: number
  unique_types: number
  operational_count: number
  down_count: number
}

export default function MachineryPage() {
  const router = useRouter()
  const [machineryData, setMachineryData] = useState<MachineryData[]>([])
  const [kpiData, setKpiData] = useState<MachineryKPI | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedRows, setExpandedRows] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [selectedMachine, setSelectedMachine] = useState<MachineryData | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false)
  const [imageDialogOpen, setImageDialogOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const itemsPerPage = 15

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [machineryResponse, kpiResponse] = await Promise.all([
        fetch("/api/machinery"),
        fetch("/api/machinery/kpi")
      ])

      if (machineryResponse.ok && kpiResponse.ok) {
        const machinery = await machineryResponse.json()
        const kpi = await kpiResponse.json()
        setMachineryData(machinery)
        setKpiData(kpi)
      }
    } catch (error) {
      console.error("Error fetching data:", error)
      toast.error("Failed to fetch data")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/machinery/${id}`, {
        method: "DELETE"
      })

      if (response.ok) {
        toast.success("Machine deleted successfully")
        setMachineryData(prev => prev.filter(machine => machine.id !== id))
        setDeleteDialogOpen(false)
        setSelectedMachine(null)
        fetchData() // Refresh KPI data
      } else {
        throw new Error("Failed to delete")
      }
    } catch (error) {
      console.error("Error deleting machine:", error)
      toast.error("Failed to delete machine")
    }
  }

 const handleEdit = (machine: MachineryData) => {
  router.push(`/dashboard/machinery/edit/${machine.id}`)
}

  // Filter machinery data based on search and filters
  const filteredData = machineryData.filter(machine => {
    const safeToLower = (str: string | null) => (str || '').toLowerCase()
    const searchTermLower = searchTerm.toLowerCase()

    const matchesSearch = 
      safeToLower(machine.machine_code).includes(searchTermLower) ||
      safeToLower(machine.type).includes(searchTermLower) ||
      safeToLower(machine.machine_group).includes(searchTermLower) ||
      safeToLower(machine.detail_description).includes(searchTermLower) ||
      safeToLower(machine.plate_no).includes(searchTermLower)

    const matchesStatus = statusFilter === "all" || machine.current_status === statusFilter
    const matchesType = typeFilter === "all" || machine.type === typeFilter
    const matchesLocation = locationFilter === "all" || machine.location === locationFilter

    return matchesSearch && matchesStatus && matchesType && matchesLocation
  })

  // Get unique values for filters
  const uniqueTypes = [...new Set(machineryData.map(m => m.type).filter(Boolean))] as string[]
  const uniqueLocations = [...new Set(machineryData.map(m => m.location).filter(Boolean))] as string[]
  const uniqueStatuses = [...new Set(machineryData.map(m => m.current_status).filter(Boolean))] as string[]

  const toggleRow = (id: number) => {
    setExpandedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    )
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Operational: { variant: "default" as const, className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-700" },
      Down: { variant: "destructive" as const, className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-300 dark:border-red-700" },
      Maintenance: { variant: "secondary" as const, className: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:border-yellow-700" },
      Available: { variant: "default" as const, className: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:border-blue-700" }
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Maintenance

    return (
      <Badge variant={config.variant} className={`${config.className} border`}>
        {status}
      </Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Operational":
        return <Truck className="h-4 w-4 text-green-600 dark:text-green-400" />
      case "Down":
        return <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
      case "Available":
        return <Truck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      default:
        return <Wrench className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
    }
  }

  const getImageUrl = (imagePath: string | null) => {
    if (!imagePath) return null
    if (imagePath.startsWith('http')) return imagePath
    return `/${imagePath}`
  }

  // Pagination calculations
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  if (loading) {
    return <LoadingSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🏗️ Machinery Management
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <Gauge className="h-4 w-4" />
            Comprehensive equipment monitoring and management system
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchData} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </Button>
       
   
<Button 
  onClick={() => router.push('/dashboard/machinery/add')}
  className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
>
  <Plus className="h-4 w-4" />
  Add Equipment
</Button>

          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Enhanced KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Machines"
          value={kpiData?.total_machines || 0}
          description="All registered equipment"
          icon={<Truck className="h-6 w-6 text-blue-600 dark:text-blue-400" />}
          trend="+5%"
          trendUp={true}
        />
        <KpiCard
          title="Operational"
          value={kpiData?.operational_count || 0}
          description="Currently working"
          icon={<Truck className="h-6 w-6 text-green-600 dark:text-green-400" />}
          trend="+12%"
          trendUp={true}
        />
        <KpiCard
          title="Down"
          value={kpiData?.down_count || 0}
          description="Requires maintenance"
          icon={<AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />}
          trend="-3%"
          trendUp={false}
        />
        <KpiCard
          title="Unique Types"
          value={kpiData?.unique_types || 0}
          description="Different machine types"
          icon={<Wrench className="h-6 w-6 text-purple-600 dark:text-purple-400" />}
          trend="+2"
          trendUp={true}
        />
      </div>

      {/* Combined Search & Filters Card */}
      <Card className="border shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Filter className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Search & Filters
              </CardTitle>
              <CardDescription>
                Find machinery using search terms and filters
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Search className="h-4 w-4" />
              Global Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by code, type, description, or plate number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Filters - Conditionally Rendered */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    {uniqueStatuses.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {uniqueTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {uniqueLocations.map(location => (
                      <SelectItem key={location} value={location}>{location}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Filter Summary */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
              Showing <span className="font-semibold text-foreground">{filteredData.length}</span> of{" "}
              <span className="font-semibold text-foreground">{machineryData.length}</span> machines
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm("")
                setStatusFilter("all")
                setTypeFilter("all")
                setLocationFilter("all")
              }}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
            >
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Machinery Table */}
      <Card className="shadow-sm">
        <CardHeader className="bg-muted/50 border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">🏭 Machinery Inventory</CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <Users className="h-4 w-4" />
                Detailed view of all equipment with expandable details
              </CardDescription>
            </div>
            <Badge variant="outline" className="bg-background">
              {currentPage} of {totalPages} Pages
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-lg overflow-hidden border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="w-[60px] font-bold">#</TableHead>
                  <TableHead className="font-bold">Type</TableHead>
                  <TableHead className="font-bold">Group</TableHead>
                  <TableHead className="font-bold">Machine Code</TableHead>
                  <TableHead className="font-bold">Description</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="text-right font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentData.map((machine, index) => (
                  <>
                    <TableRow 
                      key={machine.id} 
                      className={`group transition-all duration-200 ${
                        expandedRows.includes(machine.id) 
                          ? 'bg-muted/30 border-l-4 border-l-blue-500' 
                          : 'hover:bg-muted/20'
                      }`}
                    >
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleRow(machine.id)}
                          className={`h-8 w-8 p-0 transition-all ${
                            expandedRows.includes(machine.id) 
                              ? 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          {expandedRows.includes(machine.id) ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                      <TableCell className="font-semibold">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                            <Truck className="h-4 w-4" />
                          </div>
                          <span>{machine.type || "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900 dark:text-orange-300 dark:border-orange-700 font-medium">
                          {machine.machine_group || "N/A"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Barcode className="h-4 w-4 text-green-600 dark:text-green-400" />
                          <code className="text-sm bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded border border-green-200 dark:border-green-700 font-mono">
                            {machine.machine_code || "N/A"}
                          </code>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[250px]">
                        <div className="truncate" title={machine.detail_description || 'No description'}>
                          {machine.detail_description || <span className="text-muted-foreground italic">No description</span>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(machine.current_status)}
                          {getStatusBadge(machine.current_status)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-blue-900/20"
                            onClick={() => handleEdit(machine)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                            onClick={() => {
                              setSelectedMachine(machine)
                              setDeleteDialogOpen(true)
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    
                    {/* Enhanced Expanded Row */}
                    {expandedRows.includes(machine.id) && (
                      <TableRow className="bg-muted/10 hover:bg-muted/10">
                        <TableCell colSpan={7} className="p-0 border-t-0">
                          <div className="p-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                              {/* Left Column - Basic Information */}
                              <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-bold text-lg flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Machine Details
                                  </h4>
                                  <Badge variant="outline" className="bg-background">
                                    ID: {machine.id}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                  <DetailItem 
                                    label="Type" 
                                    value={machine.type} 
                                    icon={<Truck className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Group" 
                                    value={machine.machine_group} 
                                    icon={<Users className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Machine Code" 
                                    value={machine.machine_code} 
                                    icon={<Barcode className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Description" 
                                    value={machine.detail_description} 
                                    icon={<FileText className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Status" 
                                    value={machine.current_status} 
                                    icon={<Gauge className="h-4 w-4" />}
                                    badge
                                  />
                                  <DetailItem 
                                    label="Plate Number" 
                                    value={machine.plate_no} 
                                    icon={<Barcode className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Model" 
                                    value={machine.model} 
                                    icon={<Settings className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Chassis/Serial No" 
                                    value={machine.chassis_no_serial_no} 
                                    icon={<Barcode className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Location" 
                                    value={machine.location} 
                                    icon={<MapPin className="h-4 w-4" />}
                                  />
                                  <DetailItem 
                                    label="Created Date" 
                                    value={new Date(machine.created_at).toLocaleDateString('en-US', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })} 
                                    icon={<Calendar className="h-4 w-4" />}
                                  />
                                </div>
                              </div>

                              {/* Right Column - Image & Additional Info */}
                              <div className="space-y-6">
                                <h4 className="font-bold text-lg flex items-center gap-2">
                                  <FileText className="h-5 w-5" />
                                  Additional Information
                                </h4>
                                
                                {/* Equipment Image */}
                                <div className="space-y-3">
                                  <h5 className="font-semibold">Equipment Image</h5>
                                  {getImageUrl(machine.image_path) ? (
                                    <div className="bg-background p-4 rounded-lg border shadow-sm">
                                      <div className="flex flex-col items-center space-y-3">
                                        <div className="w-full max-w-xs border-2 border-muted rounded-xl overflow-hidden bg-muted/30 p-2">
                                          <img
                                            src={getImageUrl(machine.image_path)!}
                                            alt={machine.machine_code}
                                            className="w-full h-48 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                                            onClick={() => {
                                              setSelectedMachine(machine)
                                              setImageDialogOpen(true)
                                            }}
                                          />
                                        </div>
                                        <Button 
                                          variant="outline" 
                                          size="sm"
                                          onClick={() => {
                                            setSelectedMachine(machine)
                                            setImageDialogOpen(true)
                                          }}
                                        >
                                          <FileText className="h-4 w-4 mr-2" />
                                          View Full Size Image
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="bg-muted/30 p-8 rounded-lg border-2 border-dashed border-muted text-center">
                                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                                      <p className="text-muted-foreground font-medium">No Image Available</p>
                                      <p className="text-muted-foreground text-sm mt-1">Upload an image for this equipment</p>
                                    </div>
                                  )}
                                </div>

                                {/* Remarks Section */}
                                <div className="space-y-3">
                                  <h5 className="font-semibold flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Remarks & Notes
                                  </h5>
                                  <div className="bg-background p-4 rounded-lg border shadow-sm">
                                    <p className="text-sm">
                                      {machine.remark || (
                                        <span className="text-muted-foreground italic">No additional remarks provided</span>
                                      )}
                                    </p>
                                  </div>
                                </div>

                                {/* View History Button */}
                                <Button 
                                  onClick={() => {
                                    setSelectedMachine(machine)
                                    setHistoryDialogOpen(true)
                                  }}
                                  className="w-full"
                                >
                                  <History className="h-4 w-4 mr-2" />
                                  View Maintenance History
                                </Button>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between p-6 border-t bg-muted/10">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="font-medium">Page {currentPage} of {totalPages}</span>
                <span className="text-muted-foreground">•</span>
                <span>{filteredData.length} machines found</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2"
                >
                  <ChevronUp className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2"
                >
                  Next
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete machine <strong>{selectedMachine?.machine_code}</strong>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedMachine && handleDelete(selectedMachine.id)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Machine
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Image Dialog */}
      <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Equipment Image - {selectedMachine?.machine_code}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              {selectedMachine?.type} • {selectedMachine?.detail_description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center bg-muted/30 p-8 rounded-lg">
            {selectedMachine?.image_path && (
              <img
                src={getImageUrl(selectedMachine.image_path)!}
                alt={selectedMachine.machine_code}
                className="max-w-full max-h-[60vh] object-contain rounded-xl shadow-lg border-4 border-background"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={historyDialogOpen} onOpenChange={setHistoryDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Maintenance History - {selectedMachine?.machine_code}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Complete service and maintenance records for this equipment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {[
              { date: "2024-01-15", service: "Routine Maintenance", technician: "John Doe", cost: "$450", status: "Completed", type: "Preventive" },
              { date: "2023-11-20", service: "Engine Overhaul", technician: "Jane Smith", cost: "$2,300", status: "Completed", type: "Corrective" },
              { date: "2023-08-05", service: "Tire Replacement", technician: "Mike Johnson", cost: "$800", status: "Completed", type: "Preventive" },
              { date: "2023-05-12", service: "Hydraulic System Check", technician: "Sarah Wilson", cost: "$350", status: "Completed", type: "Inspection" },
            ].map((history, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow bg-background">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">{history.service}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm text-muted-foreground">By {history.technician}</p>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-700">
                        {history.status}
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900 dark:text-purple-300 dark:border-purple-700">
                        {history.type}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{history.cost}</p>
                  <p className="text-sm text-muted-foreground">{history.date}</p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// KPI Card Component
function KpiCard({ 
  title, 
  value, 
  description, 
  icon, 
  trend, 
  trendUp 
}: { 
  title: string
  value: number
  description: string
  icon: React.ReactNode
  trend: string
  trendUp: boolean
}) {
  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 hover:border-blue-300 dark:hover:border-blue-600">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium ${
              trendUp ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              <span>{trend}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Detail Item Component
function DetailItem({ 
  label, 
  value, 
  icon, 
  badge = false 
}: { 
  label: string
  value: string | null
  icon: React.ReactNode
  badge?: boolean
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        {icon}
        {label}
      </div>
      {badge ? (
        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:border-blue-700 font-medium">
          {value || "N/A"}
        </Badge>
      ) : (
        <p className="text-sm font-semibold">{value || <span className="text-muted-foreground italic">N/A</span>}</p>
      )}
    </div>
  )
}

// Loading Skeleton Component
function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-lg" />
        ))}
      </div>

      <Skeleton className="h-64 rounded-lg" />

      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    </div>
  )
}