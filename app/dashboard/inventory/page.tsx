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
import { Plus, Search, Edit, Trash2, AlertTriangle, Package } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data
const initialParts = [
  {
    id: "1",
    partNumber: "OIL-5W30-001",
    name: "Engine Oil 5W-30",
    category: "Fluids",
    quantity: 45,
    minStock: 20,
    location: "Shelf A1",
    unitPrice: 8.99,
    supplier: "AutoParts Inc",
  },
  {
    id: "2",
    partNumber: "BRK-PAD-002",
    name: "Brake Pads - Front",
    category: "Brakes",
    quantity: 8,
    minStock: 10,
    location: "Shelf B2",
    unitPrice: 45.0,
    supplier: "Brake Masters",
  },
  {
    id: "3",
    partNumber: "AIR-FLT-003",
    name: "Air Filter",
    category: "Filters",
    quantity: 32,
    minStock: 15,
    location: "Shelf A3",
    unitPrice: 12.5,
    supplier: "Filter Pro",
  },
  {
    id: "4",
    partNumber: "TIR-ALL-004",
    name: "All-Season Tire 225/65R17",
    category: "Tires",
    quantity: 16,
    minStock: 12,
    location: "Tire Rack 1",
    unitPrice: 125.0,
    supplier: "Tire World",
  },
  {
    id: "5",
    partNumber: "BAT-12V-005",
    name: "12V Car Battery",
    category: "Electrical",
    quantity: 5,
    minStock: 8,
    location: "Shelf C1",
    unitPrice: 89.99,
    supplier: "Power Plus",
  },
  {
    id: "6",
    partNumber: "SPK-PLG-006",
    name: "Spark Plugs (Set of 4)",
    category: "Electrical",
    quantity: 24,
    minStock: 10,
    location: "Shelf A2",
    unitPrice: 18.99,
    supplier: "AutoParts Inc",
  },
  {
    id: "7",
    partNumber: "CLT-FLD-007",
    name: "Coolant Fluid",
    category: "Fluids",
    quantity: 3,
    minStock: 15,
    location: "Shelf A1",
    unitPrice: 14.99,
    supplier: "AutoParts Inc",
  },
]

const categories = ["All", "Fluids", "Brakes", "Filters", "Tires", "Electrical"]

export default function InventoryPage() {
  const [parts, setParts] = useState(initialParts)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedPart, setSelectedPart] = useState<(typeof initialParts)[0] | null>(null)
  const [formData, setFormData] = useState({
    partNumber: "",
    name: "",
    category: "",
    quantity: "",
    minStock: "",
    location: "",
    unitPrice: "",
    supplier: "",
  })

  const filteredParts = parts.filter((part) => {
    const matchesSearch =
      part.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      part.supplier.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === "All" || part.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  const lowStockParts = parts.filter((part) => part.quantity <= part.minStock)

  const handleAddPart = () => {
    const newPart = {
      id: String(parts.length + 1),
      partNumber: formData.partNumber,
      name: formData.name,
      category: formData.category,
      quantity: Number(formData.quantity),
      minStock: Number(formData.minStock),
      location: formData.location,
      unitPrice: Number(formData.unitPrice),
      supplier: formData.supplier,
    }
    setParts([...parts, newPart])
    setIsAddDialogOpen(false)
    setFormData({
      partNumber: "",
      name: "",
      category: "",
      quantity: "",
      minStock: "",
      location: "",
      unitPrice: "",
      supplier: "",
    })
  }

  const handleEditPart = () => {
    if (!selectedPart) return
    setParts(
      parts.map((p) =>
        p.id === selectedPart.id
          ? {
              ...p,
              partNumber: formData.partNumber,
              name: formData.name,
              category: formData.category,
              quantity: Number(formData.quantity),
              minStock: Number(formData.minStock),
              location: formData.location,
              unitPrice: Number(formData.unitPrice),
              supplier: formData.supplier,
            }
          : p,
      ),
    )
    setIsEditDialogOpen(false)
    setSelectedPart(null)
    setFormData({
      partNumber: "",
      name: "",
      category: "",
      quantity: "",
      minStock: "",
      location: "",
      unitPrice: "",
      supplier: "",
    })
  }

  const handleDeletePart = (id: string) => {
    if (confirm("Are you sure you want to delete this part?")) {
      setParts(parts.filter((p) => p.id !== id))
    }
  }

  const openEditDialog = (part: (typeof initialParts)[0]) => {
    setSelectedPart(part)
    setFormData({
      partNumber: part.partNumber,
      name: part.name,
      category: part.category,
      quantity: String(part.quantity),
      minStock: String(part.minStock),
      location: part.location,
      unitPrice: String(part.unitPrice),
      supplier: part.supplier,
    })
    setIsEditDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
          <p className="text-muted-foreground">Manage parts, stock levels, and suppliers</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Part
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Part</DialogTitle>
              <DialogDescription>Enter the part information below.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="partNumber">Part Number</Label>
                <Input
                  id="partNumber"
                  placeholder="OIL-5W30-001"
                  value={formData.partNumber}
                  onChange={(e) => setFormData({ ...formData, partNumber: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">Part Name</Label>
                <Input
                  id="name"
                  placeholder="Engine Oil 5W-30"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories
                      .filter((c) => c !== "All")
                      .map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="45"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="minStock">Minimum Stock</Label>
                <Input
                  id="minStock"
                  type="number"
                  placeholder="20"
                  value={formData.minStock}
                  onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Shelf A1"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="unitPrice">Unit Price ($)</Label>
                <Input
                  id="unitPrice"
                  type="number"
                  step="0.01"
                  placeholder="8.99"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Input
                  id="supplier"
                  placeholder="AutoParts Inc"
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddPart}>Add Part</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Low Stock Alert */}
      {lowStockParts.length > 0 && (
        <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-orange-900 dark:text-orange-100">Low Stock Alert</h3>
              <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                {lowStockParts.length} item{lowStockParts.length > 1 ? "s" : ""} need reordering
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {lowStockParts.map((part) => (
                  <Badge key={part.id} variant="outline" className="bg-white dark:bg-orange-950">
                    {part.name} ({part.quantity} left)
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by part number, name, or supplier..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Badge variant="secondary" className="text-sm">
          {filteredParts.length} parts
        </Badge>
      </div>

      {/* Inventory Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Total Parts</p>
          </div>
          <div className="text-2xl font-bold">{parts.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Total Quantity</p>
          </div>
          <div className="text-2xl font-bold">{parts.reduce((sum, part) => sum + part.quantity, 0)}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <p className="text-sm text-muted-foreground">Low Stock</p>
          </div>
          <div className="text-2xl font-bold text-orange-600">{lowStockParts.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Inventory Value</p>
          </div>
          <div className="text-2xl font-bold">
            ${parts.reduce((sum, part) => sum + part.quantity * part.unitPrice, 0).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Parts Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Part Number</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Unit Price</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredParts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No parts found
                </TableCell>
              </TableRow>
            ) : (
              filteredParts.map((part) => (
                <TableRow key={part.id}>
                  <TableCell className="font-mono text-sm">{part.partNumber}</TableCell>
                  <TableCell className="font-medium">{part.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{part.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={part.quantity <= part.minStock ? "text-orange-600 font-semibold" : ""}>
                        {part.quantity}
                      </span>
                      {part.quantity <= part.minStock && <AlertTriangle className="h-4 w-4 text-orange-600" />}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{part.location}</TableCell>
                  <TableCell className="font-medium">${part.unitPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{part.supplier}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(part)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeletePart(part.id)}>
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
            <DialogTitle>Edit Part</DialogTitle>
            <DialogDescription>Update the part information below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="edit-partNumber">Part Number</Label>
              <Input
                id="edit-partNumber"
                value={formData.partNumber}
                onChange={(e) => setFormData({ ...formData, partNumber: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Part Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="edit-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories
                    .filter((c) => c !== "All")
                    .map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-quantity">Quantity</Label>
              <Input
                id="edit-quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-minStock">Minimum Stock</Label>
              <Input
                id="edit-minStock"
                type="number"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-unitPrice">Unit Price ($)</Label>
              <Input
                id="edit-unitPrice"
                type="number"
                step="0.01"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-supplier">Supplier</Label>
              <Input
                id="edit-supplier"
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditPart}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
