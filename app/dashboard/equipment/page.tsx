"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Eye,
  Wrench,
  FileText,
  TrendingUp,
  AlertCircle,
  Activity,
  Zap,
  Target,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ResponsiveBar } from "@nivo/bar"
import { Progress } from "@/components/ui/progress"

const equipmentData = [
  {
    id: "EX-001",
    name: "Excavator CAT 320",
    type: "Excavator",
    model: "CAT 320D",
    serialNo: "CAT0320DXHT01234",
    status: "Operational",
    location: "Site A - Addis Ababa",
    lastMaintenance: "2025-01-05",
    nextPM: "2025-02-05",
    hours: 2450,
    availability: 98,
  },
  {
    id: "EX-002",
    name: "Excavator Komatsu PC200",
    type: "Excavator",
    model: "PC200-8",
    serialNo: "KMTPC20012345",
    status: "Under Maintenance",
    location: "Workshop - Central",
    lastMaintenance: "2025-01-10",
    nextPM: "2025-02-10",
    hours: 3120,
    availability: 85,
  },
  {
    id: "BD-001",
    name: "Bulldozer CAT D6",
    type: "Bulldozer",
    model: "CAT D6T",
    serialNo: "CATD6T987654",
    status: "Down",
    location: "Site B - Dire Dawa",
    lastMaintenance: "2024-12-20",
    nextPM: "2025-01-20",
    hours: 4200,
    availability: 72,
  },
  {
    id: "LD-001",
    name: "Wheel Loader CAT 950",
    type: "Loader",
    model: "CAT 950H",
    serialNo: "CAT950H456789",
    status: "Operational",
    location: "Site A - Addis Ababa",
    lastMaintenance: "2025-01-08",
    nextPM: "2025-02-08",
    hours: 1890,
    availability: 96,
  },
  {
    id: "TR-001",
    name: "Dump Truck Volvo A40",
    type: "Truck",
    model: "Volvo A40G",
    serialNo: "VLVA40G123456",
    status: "Operational",
    location: "Site C - Hawassa",
    lastMaintenance: "2025-01-12",
    nextPM: "2025-02-12",
    hours: 5600,
    availability: 94,
  },
  {
    id: "GR-001",
    name: "Motor Grader CAT 140",
    type: "Grader",
    model: "CAT 140M",
    serialNo: "CAT140M789012",
    status: "Operational",
    location: "Site B - Dire Dawa",
    lastMaintenance: "2025-01-15",
    nextPM: "2025-02-15",
    hours: 3340,
    availability: 97,
  },
]

const equipmentTypeData = [
  { type: "Excavators", count: 15, operational: 14 },
  { type: "Bulldozers", count: 10, operational: 9 },
  { type: "Loaders", count: 20, operational: 18 },
  { type: "Trucks", count: 30, operational: 28 },
  { type: "Graders", count: 8, operational: 7 },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

export default function EquipmentPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredEquipment = equipmentData.filter((equipment) => {
    const matchesSearch =
      equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      equipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      equipment.model.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || equipment.status === statusFilter
    const matchesType = typeFilter === "all" || equipment.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Operational":
        return (
          <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20">
            Operational
          </Badge>
        )
      case "Under Maintenance":
        return (
          <Badge variant="secondary" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
            Under Maintenance
          </Badge>
        )
      case "Down":
        return (
          <Badge variant="destructive" className="animate-pulse">
            Down
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Equipment Management
          </h1>
          <p className="text-muted-foreground mt-1">Manage and monitor your entire equipment fleet</p>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
          <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 group">
            <Plus className="mr-2 h-4 w-4 group-hover:rotate-90 transition-transform" />
            Add Equipment
          </Button>
        </motion.div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid gap-4 md:grid-cols-4">
        {[
          {
            title: "Total Equipment",
            value: "83",
            subtitle: "Across all sites",
            icon: Target,
            gradient: "from-blue-500/10 to-cyan-500/10",
            iconColor: "text-blue-500",
          },
          {
            title: "Operational",
            value: "76",
            subtitle: "91.6% availability",
            icon: Activity,
            gradient: "from-emerald-500/10 to-teal-500/10",
            iconColor: "text-emerald-500",
          },
          {
            title: "Under Maintenance",
            value: "5",
            subtitle: "6.0% of fleet",
            icon: Wrench,
            gradient: "from-purple-500/10 to-pink-500/10",
            iconColor: "text-purple-500",
          },
          {
            title: "Down",
            value: "2",
            subtitle: "Requires attention",
            icon: AlertCircle,
            gradient: "from-orange-500/10 to-red-500/10",
            iconColor: "text-orange-500",
          },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeInUp}>
            <Card
              className={`relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group bg-gradient-to-br ${stat.gradient}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <div
                    className={`p-2 rounded-lg bg-background/50 backdrop-blur-sm group-hover:scale-110 transition-transform ${stat.iconColor}`}
                  >
                    <stat.icon className="h-4 w-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                  className="text-2xl font-bold"
                >
                  {stat.value}
                </motion.div>
                <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Zap className="h-4 w-4 text-primary" />
              </div>
              Fleet Distribution by Type
            </CardTitle>
            <CardDescription>Total equipment count vs operational status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveBar
                data={equipmentTypeData}
                keys={["count", "operational"]}
                indexBy="type"
                margin={{ top: 20, right: 130, bottom: 50, left: 60 }}
                padding={0.3}
                groupMode="grouped"
                valueScale={{ type: "linear" }}
                colors={["hsl(var(--chart-1))", "hsl(var(--chart-3))"]}
                borderRadius={6}
                axisTop={null}
                axisRight={null}
                axisBottom={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                }}
                axisLeft={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                }}
                labelSkipWidth={12}
                labelSkipHeight={12}
                legends={[
                  {
                    dataFrom: "keys",
                    anchor: "bottom-right",
                    direction: "column",
                    justify: false,
                    translateX: 120,
                    translateY: 0,
                    itemsSpacing: 2,
                    itemWidth: 100,
                    itemHeight: 20,
                    itemDirection: "left-to-right",
                    symbolSize: 12,
                    symbolShape: "circle",
                  },
                ]}
                animate={true}
                motionConfig="gentle"
                theme={{
                  axis: {
                    ticks: {
                      text: {
                        fontSize: 11,
                        fill: "hsl(var(--muted-foreground))",
                      },
                    },
                  },
                  grid: {
                    line: {
                      stroke: "hsl(var(--border))",
                      strokeWidth: 1,
                    },
                  },
                  legends: {
                    text: {
                      fontSize: 11,
                      fill: "hsl(var(--muted-foreground))",
                    },
                  },
                }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <CardTitle>Equipment List</CardTitle>
                <CardDescription>View and manage all equipment in your fleet</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search equipment..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-background/50 border-border/50 focus:border-primary/50"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[160px] bg-background/50 border-border/50">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                    <SelectItem value="Down">Down</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[160px] bg-background/50 border-border/50">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Excavator">Excavator</SelectItem>
                    <SelectItem value="Bulldozer">Bulldozer</SelectItem>
                    <SelectItem value="Loader">Loader</SelectItem>
                    <SelectItem value="Truck">Truck</SelectItem>
                    <SelectItem value="Grader">Grader</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-border/50">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Equipment ID</TableHead>
                    <TableHead>Name & Model</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>Availability</TableHead>
                    <TableHead>Next PM</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {filteredEquipment.map((equipment, i) => (
                      <motion.tr
                        key={equipment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: i * 0.05 }}
                        className="group hover:bg-muted/50 transition-colors"
                      >
                        <TableCell className="font-medium">{equipment.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium group-hover:text-primary transition-colors">
                              {equipment.name}
                            </div>
                            <div className="text-xs text-muted-foreground">{equipment.model}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-background/50">
                            {equipment.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(equipment.status)}</TableCell>
                        <TableCell className="text-sm">{equipment.location}</TableCell>
                        <TableCell>{equipment.hours.toLocaleString()} hrs</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-medium">{equipment.availability}%</div>
                              {equipment.availability >= 95 ? (
                                <TrendingUp className="h-4 w-4 text-emerald-500" />
                              ) : equipment.availability < 80 ? (
                                <AlertCircle className="h-4 w-4 text-destructive" />
                              ) : null}
                            </div>
                            <Progress value={equipment.availability} className="h-1.5 w-20" />
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{equipment.nextPM}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="cursor-pointer">
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer">
                                <Wrench className="mr-2 h-4 w-4" />
                                Create Work Order
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer">
                                <FileText className="mr-2 h-4 w-4" />
                                View History
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>
            {filteredEquipment.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <p className="text-muted-foreground">No equipment found matching your filters</p>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
