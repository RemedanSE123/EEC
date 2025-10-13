"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown, ChevronUp, Edit, Trash2, Truck, Wrench, AlertTriangle, Search, Filter, Download, Calendar, Eye, History, FileText, MapPin, Barcode, Settings, RefreshCw, Star, Users, Clock, Battery, Fuel, Thermometer, Gauge } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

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
  const [imageDialogOpen, setImageDialogOpen] = useState(false)
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false)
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
    } finally {
      setLoading(false)
    }
  }

  // Filter machinery data based on search and filters
  const filteredData = machineryData.filter(machine => {
    // Safe string conversion function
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

  // Get unique values for filters with null safety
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
      Operational: { variant: "default" as const, className: "bg-green-100 text-green-800 border-green-200" },
      Down: { variant: "destructive" as const, className: "bg-red-100 text-red-800 border-red-200" },
      Maintenance: { variant: "secondary" as const, className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
      Available: { variant: "default" as const, className: "bg-blue-100 text-blue-800 border-blue-200" }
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
        return <Truck className="h-4 w-4 text-green-600" />
      case "Down":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "Available":
        return <Truck className="h-4 w-4 text-blue-600" />
      default:
        return <Wrench className="h-4 w-4 text-yellow-600" />
    }
  }

  // Fix image path - convert relative paths to absolute
  const getImageUrl = (imagePath: string | null) => {
    if (!imagePath) return null
    // If it's already a full URL, return as is
    if (imagePath.startsWith('http')) return imagePath
    // Convert relative path to absolute URL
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
          icon={<Truck className="h-6 w-6 text-blue-600" />}
          trend="+5%"
          trendUp={true}
          gradient="from-blue-500 to-cyan-500"
        />
        <KpiCard
          title="Operational"
          value={kpiData?.operational_count || 0}
          description="Currently working"
          icon={<Truck className="h-6 w-6 text-green-600" />}
          trend="+12%"
          trendUp={true}
          gradient="from-green-500 to-emerald-500"
        />
        <KpiCard
          title="Down"
          value={kpiData?.down_count || 0}
          description="Requires maintenance"
          icon={<AlertTriangle className="h-6 w-6 text-red-600" />}
          trend="-3%"
          trendUp={false}
          gradient="from-red-500 to-orange-500"
        />
        <KpiCard
          title="Unique Types"
          value={kpiData?.unique_types || 0}
          description="Different machine types"
          icon={<Wrench className="h-6 w-6 text-purple-600" />}
          trend="+2"
          trendUp={true}
          gradient="from-purple-500 to-pink-500"
        />
      </div>

      {/* Advanced Search & Filters */}
      <Card className="border-l-4 border-l-blue-500 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="h-5 w-5 text-blue-600" />
            Advanced Filters & Search
          </CardTitle>
          <CardDescription>
            Filter machinery by multiple criteria for precise results
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Search className="h-4 w-4" />
                Global Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search machines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 border-blue-200 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status Filter</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="border-blue-200">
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
              <label className="text-sm font-medium">Type Filter</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="border-blue-200">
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
              <label className="text-sm font-medium">Location Filter</label>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="border-blue-200">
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

          {/* Filter Summary */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
              Showing <span className="font-semibold text-blue-600">{filteredData.length}</span> of{" "}
              <span className="font-semibold">{machineryData.length}</span> machines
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
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Clear All Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Machinery Table */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50/30 border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">🏭 Machinery Inventory</CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <Users className="h-4 w-4" />
                Detailed view of all equipment with expandable details and comprehensive information
              </CardDescription>
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {currentPage} of {totalPages} Pages
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-lg overflow-hidden border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-blue-50 to-indigo-50 hover:bg-blue-50">
                  <TableHead className="w-[60px] font-bold text-blue-900">#</TableHead>
                  <TableHead className="font-bold text-blue-900">Type</TableHead>
                  <TableHead className="font-bold text-blue-900">Group</TableHead>
                  <TableHead className="font-bold text-blue-900">Machine Code</TableHead>
                  <TableHead className="font-bold text-blue-900">Description</TableHead>
                  <TableHead className="font-bold text-blue-900">Status</TableHead>
                  <TableHead className="text-right font-bold text-blue-900">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentData.map((machine, index) => (
                  <>
                    <TableRow 
                      key={machine.id} 
                      className={`group transition-all duration-200 ${
                        expandedRows.includes(machine.id) 
                          ? 'bg-gradient-to-r from-blue-50 to-sky-50 border-blue-200' 
                          : 'hover:bg-gray-50/80'
                      }`}
                    >
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleRow(machine.id)}
                          className={`h-8 w-8 p-0 transition-all ${
                            expandedRows.includes(machine.id) 
                              ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                              : 'hover:bg-blue-50'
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
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                            <Truck className="h-4 w-4" />
                          </div>
                          <span className="text-gray-900">{machine.type || "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 font-medium">
                          {machine.machine_group || "N/A"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Barcode className="h-4 w-4 text-green-600" />
                          <code className="text-sm bg-green-50 text-green-700 px-2 py-1 rounded border border-green-200 font-mono">
                            {machine.machine_code || "N/A"}
                          </code>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[250px]">
                        <div className="truncate text-gray-700" title={machine.detail_description || 'No description'}>
                          {machine.detail_description || <span className="text-gray-400 italic">No description</span>}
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
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            onClick={() => setSelectedMachine(machine)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    
                    {/* Enhanced Expanded Row */}
                    {expandedRows.includes(machine.id) && (
                      <TableRow className="bg-gradient-to-r from-blue-25 to-sky-25 hover:bg-blue-25">
                        <TableCell colSpan={7} className="p-0 border-t-0">
                          <div className="p-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                              {/* Left Column - Basic Information */}
                              <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-bold text-lg flex items-center gap-2 text-blue-900">
                                    <FileText className="h-5 w-5" />
                                    Machine Details
                                  </h4>
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                    ID: {machine.id}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                  <DetailItem 
                                    label="Plate Number" 
                                    value={machine.plate_no} 
                                    icon={<Barcode className="h-4 w-4 text-blue-600" />}
                                  />
                                  <DetailItem 
                                    label="Model" 
                                    value={machine.model} 
                                    icon={<Settings className="h-4 w-4 text-green-600" />}
                                  />
                                  <DetailItem 
                                    label="Chassis/Serial No" 
                                    value={machine.chassis_no_serial_no} 
                                    icon={<Barcode className="h-4 w-4 text-purple-600" />}
                                  />
                                  <DetailItem 
                                    label="Location" 
                                    value={machine.location} 
                                    icon={<MapPin className="h-4 w-4 text-red-600" />}
                                  />
                                  <DetailItem 
                                    label="Created Date" 
                                    value={new Date(machine.created_at).toLocaleDateString('en-US', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })} 
                                    icon={<Calendar className="h-4 w-4 text-orange-600" />}
                                  />
                                  <DetailItem 
                                    label="Current Status" 
                                    value={machine.current_status} 
                                    icon={<Gauge className="h-4 w-4 text-cyan-600" />}
                                    badge
                                  />
                                </div>

                                {/* Remarks Section */}
                                <div className="space-y-3">
                                  <h5 className="font-semibold text-gray-700 flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Remarks & Notes
                                  </h5>
                                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <p className="text-sm text-gray-700">
                                      {machine.remark || (
                                        <span className="text-gray-400 italic">No additional remarks provided</span>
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
                                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2.5"
                                >
                                  <History className="h-4 w-4 mr-2" />
                                  View Maintenance History
                                </Button>
                              </div>

                              {/* Right Column - Image & Additional Info */}
                              <div className="space-y-6">
                                <h4 className="font-bold text-lg flex items-center gap-2 text-blue-900">
                                  <Star className="h-5 w-5" />
                                  Visual & Additional Information
                                </h4>
                                
                                {/* Equipment Image */}
                                <div className="space-y-3">
                                  <h5 className="font-semibold text-gray-700">Equipment Image</h5>
                                  {getImageUrl(machine.image_path) ? (
                                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                      <div className="flex flex-col items-center space-y-3">
                                        <div className="w-full max-w-xs border-2 border-blue-200 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 p-2">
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
                                          className="border-blue-300 text-blue-700 hover:bg-blue-50"
                                        >
                                          <Eye className="h-4 w-4 mr-2" />
                                          View Full Size Image
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="bg-gray-50 p-8 rounded-lg border-2 border-dashed border-gray-300 text-center">
                                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                      <p className="text-gray-500 font-medium">No Image Available</p>
                                      <p className="text-gray-400 text-sm mt-1">Upload an image for this equipment</p>
                                    </div>
                                  )}
                                </div>

                                {/* Quick Stats */}
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                                  <h5 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    Quick Stats
                                  </h5>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex items-center gap-2">
                                      <Battery className="h-4 w-4 text-green-600" />
                                      <span className="text-gray-700">Health:</span>
                                      <Badge className="bg-green-100 text-green-700">Good</Badge>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Fuel className="h-4 w-4 text-blue-600" />
                                      <span className="text-gray-700">Fuel:</span>
                                      <Badge className="bg-blue-100 text-blue-700">85%</Badge>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Thermometer className="h-4 w-4 text-orange-600" />
                                      <span className="text-gray-700">Temp:</span>
                                      <Badge className="bg-orange-100 text-orange-700">Normal</Badge>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Gauge className="h-4 w-4 text-purple-600" />
                                      <span className="text-gray-700">Usage:</span>
                                      <Badge className="bg-purple-100 text-purple-700">Medium</Badge>
                                    </div>
                                  </div>
                                </div>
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

          {/* Enhanced Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between p-6 border-t bg-gray-50/50">
              <div className="text-sm text-gray-600 flex items-center gap-2">
                <span className="font-medium">Page {currentPage} of {totalPages}</span>
                <span className="text-gray-400">•</span>
                <span>{filteredData.length} machines found</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 border-gray-300"
                >
                  <ChevronUp className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 border-gray-300"
                >
                  Next
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Enhanced Image Dialog */}
      <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-blue-600" />
              Equipment Image - {selectedMachine?.machine_code}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              {selectedMachine?.type} • {selectedMachine?.detail_description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg">
            {selectedMachine?.image_path && (
              <img
                src={getImageUrl(selectedMachine.image_path)!}
                alt={selectedMachine.machine_code}
                className="max-w-full max-h-[60vh] object-contain rounded-xl shadow-2xl border-4 border-white"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced History Dialog */}
      <Dialog open={historyDialogOpen} onOpenChange={setHistoryDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-green-600" />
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
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow bg-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{history.service}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm text-gray-600">By {history.technician}</p>
                      <Badge variant="outline" className={
                        history.type === "Preventive" ? "bg-green-50 text-green-700 border-green-200" :
                        history.type === "Corrective" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                        "bg-blue-50 text-blue-700 border-blue-200"
                      }>
                        {history.type}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-900">{history.cost}</p>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    {history.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Enhanced KPI Card Component
function KpiCard({ title, value, description, icon, trend, trendUp, gradient }: { 
  title: string; 
  value: number; 
  description: string; 
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
  gradient: string;
}) {
  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl border-0">
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-10`}></div>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
        <CardTitle className="text-sm font-semibold text-gray-700">{title}</CardTitle>
        <div className="p-2 rounded-full bg-white shadow-sm">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-3xl font-bold text-gray-900 mb-1">{value.toLocaleString()}</div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-600">{description}</p>
          <Badge variant={trendUp ? "default" : "destructive"} className={
            trendUp 
              ? "bg-green-100 text-green-700 hover:bg-green-100" 
              : "bg-red-100 text-red-700 hover:bg-red-100"
          }>
            {trend}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

// Enhanced DetailItem Component
function DetailItem({ label, value, icon, badge }: { label: string; value: string; icon?: React.ReactNode; badge?: boolean }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-semibold text-gray-700">{label}:</span>
      </div>
      {badge ? (
        <Badge className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1.5">
          {value || "Not specified"}
        </Badge>
      ) : (
        <p className="text-sm font-medium bg-white p-3 rounded-lg border border-gray-200 shadow-sm min-h-[3rem] flex items-center text-gray-900">
          {value || <span className="text-gray-400 italic">Not specified</span>}
        </p>
      )}
    </div>
  )
}

// Enhanced Loading Skeleton
function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96 mt-2" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-9 w-32" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-7 w-12 mb-1" />
              <div className="flex gap-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-8" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}