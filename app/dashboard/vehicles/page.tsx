"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search, Edit, Trash2, Eye, CarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data
const initialVehicles = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2020,
    vin: "1HGBH41JXMN109186",
    licensePlate: "ABC-1234",
    color: "Silver",
    mileage: 45000,
    customerId: "1",
    customerName: "John Smith",
    lastService: "2025-01-05",
  },
  {
    id: "2",
    make: "Honda",
    model: "CR-V",
    year: 2019,
    vin: "2HGBH41JXMN109187",
    licensePlate: "XYZ-5678",
    color: "Black",
    mileage: 52000,
    customerId: "1",
    customerName: "John Smith",
    lastService: "2024-12-20",
  },
  {
    id: "3",
    make: "Honda",
    model: "Civic",
    year: 2019,
    vin: "3HGBH41JXMN109188",
    licensePlate: "DEF-9012",
    color: "Blue",
    mileage: 38000,
    customerId: "2",
    customerName: "Sarah Johnson",
    lastService: "2025-01-08",
  },
  {
    id: "4",
    make: "Ford",
    model: "F-150",
    year: 2021,
    vin: "4HGBH41JXMN109189",
    licensePlate: "GHI-3456",
    color: "Red",
    mileage: 28000,
    customerId: "3",
    customerName: "Michael Brown",
    lastService: "2025-01-07",
  },
  {
    id: "5",
    make: "BMW",
    model: "3 Series",
    year: 2018,
    vin: "5HGBH41JXMN109190",
    licensePlate: "JKL-7890",
    color: "White",
    mileage: 65000,
    customerId: "4",
    customerName: "Emily Davis",
    lastService: "2025-01-06",
  },
]

const mockCustomers = [
  { id: "1", name: "John Smith" },
  { id: "2", name: "Sarah Johnson" },
  { id: "3", name: "Michael Brown" },
  { id: "4", name: "Emily Davis" },
  { id: "5", name: "David Wilson" },
]

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState(initialVehicles)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState<(typeof initialVehicles)[0] | null>(null)
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    vin: "",
    licensePlate: "",
    color: "",
    mileage: "",
    customerId: "",
  })

  const filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.vin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.customerName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddVehicle = () => {
    const customer = mockCustomers.find((c) => c.id === formData.customerId)
    const newVehicle = {
      id: String(vehicles.length + 1),
      make: formData.make,
      model: formData.model,
      year: Number(formData.year),
      vin: formData.vin,
      licensePlate: formData.licensePlate,
      color: formData.color,
      mileage: Number(formData.mileage),
      customerId: formData.customerId,
      customerName: customer?.name || "",
      lastService: new Date().toISOString().split("T")[0],
    }
    setVehicles([...vehicles, newVehicle])
    setIsAddDialogOpen(false)
    setFormData({ make: "", model: "", year: "", vin: "", licensePlate: "", color: "", mileage: "", customerId: "" })
  }

  const handleEditVehicle = () => {
    if (!selectedVehicle) return
    const customer = mockCustomers.find((c) => c.id === formData.customerId)
    setVehicles(
      vehicles.map((v) =>
        v.id === selectedVehicle.id
          ? {
              ...v,
              make: formData.make,
              model: formData.model,
              year: Number(formData.year),
              vin: formData.vin,
              licensePlate: formData.licensePlate,
              color: formData.color,
              mileage: Number(formData.mileage),
              customerId: formData.customerId,
              customerName: customer?.name || "",
            }
          : v,
      ),
    )
    setIsEditDialogOpen(false)
    setSelectedVehicle(null)
    setFormData({ make: "", model: "", year: "", vin: "", licensePlate: "", color: "", mileage: "", customerId: "" })
  }

  const handleDeleteVehicle = (id: string) => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      setVehicles(vehicles.filter((v) => v.id !== id))
    }
  }

  const openEditDialog = (vehicle: (typeof initialVehicles)[0]) => {
    setSelectedVehicle(vehicle)
    setFormData({
      make: vehicle.make,
      model: vehicle.model,
      year: String(vehicle.year),
      vin: vehicle.vin,
      licensePlate: vehicle.licensePlate,
      color: vehicle.color,
      mileage: String(vehicle.mileage),
      customerId: vehicle.customerId,
    })
    setIsEditDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vehicles</h1>
          <p className="text-muted-foreground">Manage vehicle records and service history</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
              <DialogDescription>Enter the vehicle information below.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="customer">Customer</Label>
                <Select
                  value={formData.customerId}
                  onValueChange={(value) => setFormData({ ...formData, customerId: value })}
                >
                  <SelectTrigger id="customer">
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCustomers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="make">Make</Label>
                <Input
                  id="make"
                  placeholder="Toyota"
                  value={formData.make}
                  onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  placeholder="Camry"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  type="number"
                  placeholder="2020"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="vin">VIN</Label>
                <Input
                  id="vin"
                  placeholder="1HGBH41JXMN109186"
                  value={formData.vin}
                  onChange={(e) => setFormData({ ...formData, vin: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="licensePlate">License Plate</Label>
                <Input
                  id="licensePlate"
                  placeholder="ABC-1234"
                  value={formData.licensePlate}
                  onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  placeholder="Silver"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mileage">Current Mileage</Label>
                <Input
                  id="mileage"
                  type="number"
                  placeholder="45000"
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddVehicle}>Add Vehicle</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by make, model, plate, VIN, or owner..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Badge variant="secondary" className="text-sm">
          {filteredVehicles.length} vehicles
        </Badge>
      </div>

      {/* Vehicles Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>VIN</TableHead>
              <TableHead>License Plate</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Mileage</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Last Service</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVehicles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No vehicles found
                </TableCell>
              </TableRow>
            ) : (
              filteredVehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <CarIcon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{vehicle.vin}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{vehicle.licensePlate}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{vehicle.color}</TableCell>
                  <TableCell className="text-sm">{vehicle.mileage.toLocaleString()} mi</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{vehicle.customerName}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(vehicle.lastService).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/dashboard/vehicles/${vehicle.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(vehicle)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteVehicle(vehicle.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Vehicle</DialogTitle>
            <DialogDescription>Update the vehicle information below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="edit-customer">Customer</Label>
              <Select
                value={formData.customerId}
                onValueChange={(value) => setFormData({ ...formData, customerId: value })}
              >
                <SelectTrigger id="edit-customer">
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  {mockCustomers.map((customer) => (
                    <SelectItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-make">Make</Label>
              <Input
                id="edit-make"
                value={formData.make}
                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-model">Model</Label>
              <Input
                id="edit-model"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-year">Year</Label>
              <Input
                id="edit-year"
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-vin">VIN</Label>
              <Input
                id="edit-vin"
                value={formData.vin}
                onChange={(e) => setFormData({ ...formData, vin: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-licensePlate">License Plate</Label>
              <Input
                id="edit-licensePlate"
                value={formData.licensePlate}
                onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-color">Color</Label>
              <Input
                id="edit-color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-mileage">Current Mileage</Label>
              <Input
                id="edit-mileage"
                type="number"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditVehicle}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
