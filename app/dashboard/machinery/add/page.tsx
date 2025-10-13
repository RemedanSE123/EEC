"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { ArrowLeft, Save, Upload, Plus, X } from "lucide-react"
import { toast } from "sonner"

export default function AddEquipmentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [types, setTypes] = useState<string[]>([])
  const [groups, setGroups] = useState<string[]>([])
  const [showAddType, setShowAddType] = useState(false)
  const [showAddGroup, setShowAddGroup] = useState(false)
  const [newType, setNewType] = useState("")
  const [newGroup, setNewGroup] = useState("")
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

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
    image_path: ""
  })

  useEffect(() => {
    fetchTypes()
  }, [])

  useEffect(() => {
    if (formData.type && formData.type !== "all") {
      fetchGroups(formData.type)
    } else {
      setGroups([])
    }
  }, [formData.type])

  const fetchTypes = async () => {
    try {
      const response = await fetch("/api/machinery/types")
      if (response.ok) {
        const data = await response.json()
        setTypes(data)
      }
    } catch (error) {
      console.error("Error fetching types:", error)
      toast.error("Failed to load types")
    }
  }

  const fetchGroups = async (type: string) => {
    try {
      const response = await fetch(`/api/machinery/groups?type=${type}`)
      if (response.ok) {
        const data = await response.json()
        setGroups(data)
      }
    } catch (error) {
      console.error("Error fetching groups:", error)
      toast.error("Failed to load groups")
    }
  }

  const handleAddType = async () => {
    if (!newType.trim()) {
      toast.error("Please enter a type name")
      return
    }

    try {
      const response = await fetch("/api/machinery/types", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ type: newType }),
      })

      if (response.ok) {
        toast.success("Type added successfully!")
        setNewType("")
        setShowAddType(false)
        fetchTypes() // Refresh types list
        setFormData(prev => ({ ...prev, type: newType }))
      } else {
        throw new Error("Failed to add type")
      }
    } catch (error) {
      console.error("Error adding type:", error)
      toast.error("Failed to add type")
    }
  }

  const handleAddGroup = async () => {
    if (!newGroup.trim()) {
      toast.error("Please enter a group name")
      return
    }

    if (!formData.type) {
      toast.error("Please select a type first")
      return
    }

    try {
      const response = await fetch("/api/machinery/groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ group: newGroup, type: formData.type }),
      })

      if (response.ok) {
        toast.success("Group added successfully!")
        setNewGroup("")
        setShowAddGroup(false)
        fetchGroups(formData.type) // Refresh groups list
        setFormData(prev => ({ ...prev, machine_group: newGroup }))
      } else {
        throw new Error("Failed to add group")
      }
    } catch (error) {
      console.error("Error adding group:", error)
      toast.error("Failed to add group")
    }
  }

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true)
    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        setFormData(prev => ({ ...prev, image_path: result.filePath }))
        toast.success("Image uploaded successfully!")
      } else {
        throw new Error("Failed to upload image")
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      toast.error("Failed to upload image")
    } finally {
      setUploadingImage(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please select an image file")
        return
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB")
        return
      }

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      handleImageUpload(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    setFormData(prev => ({ ...prev, image_path: "" }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.type || !formData.machine_group || !formData.machine_code || !formData.current_status) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/machinery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success("Equipment added successfully!")
        router.push("/dashboard/machinery")
      } else {
        throw new Error("Failed to add equipment")
      }
    } catch (error) {
      console.error("Error adding equipment:", error)
      toast.error("Failed to add equipment")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            ➕ Add New Equipment
          </h1>
          <p className="text-muted-foreground mt-2">
            Register new machinery and equipment in the system
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="shadow-sm">
          <CardHeader className="bg-muted/50 border-b">
            <CardTitle className="text-xl">🏭 Equipment Information</CardTitle>
            <CardDescription>
              Enter the details of the new equipment. All fields marked with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Type Field with Add Button */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddType(true)}
                    className="h-6 w-6 p-0 text-green-600 hover:text-green-700"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleChange("type", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Machine Group Field with Add Button */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">
                    Machine Group <span className="text-red-500">*</span>
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddGroup(true)}
                    disabled={!formData.type}
                    className="h-6 w-6 p-0 text-green-600 hover:text-green-700 disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Select
                  value={formData.machine_group}
                  onValueChange={(value) => handleChange("machine_group", value)}
                  required
                  disabled={!formData.type}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={formData.type ? "Select group" : "Select type first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {groups.map((group) => (
                      <SelectItem key={group} value={group}>
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Machine Code <span className="text-red-500">*</span>
                </label>
                <Input
                  value={formData.machine_code}
                  onChange={(e) => handleChange("machine_code", e.target.value)}
                  placeholder="e.g., EXC-001"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Plate Number</label>
                <Input
                  value={formData.plate_no}
                  onChange={(e) => handleChange("plate_no", e.target.value)}
                  placeholder="e.g., ABC-123"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Model</label>
                <Input
                  value={formData.model}
                  onChange={(e) => handleChange("model", e.target.value)}
                  placeholder="e.g., CAT 320D"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Chassis/Serial No</label>
                <Input
                  value={formData.chassis_no_serial_no}
                  onChange={(e) => handleChange("chassis_no_serial_no", e.target.value)}
                  placeholder="e.g., CHS-123456"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Status <span className="text-red-500">*</span>
                </label>
                <Select
                  value={formData.current_status}
                  onValueChange={(value) => handleChange("current_status", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Down">Down</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Available">Available</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="e.g., Site A, Warehouse"
                />
              </div>

              {/* Image Upload Field */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium">Equipment Image</label>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={uploadingImage}
                      className="flex-1"
                    />
                    {uploadingImage && (
                      <div className="text-sm text-muted-foreground">Uploading...</div>
                    )}
                  </div>
                  
                  {imagePreview && (
                    <div className="relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Equipment preview"
                        className="h-32 w-32 object-cover rounded-lg border"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                  
                  {formData.image_path && !imagePreview && (
                    <div className="text-sm text-green-600">
                      ✓ Image uploaded successfully
                    </div>
                  )}
                </div>
              </div>

              {/* Full Width Fields */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={formData.detail_description}
                  onChange={(e) => handleChange("detail_description", e.target.value)}
                  placeholder="Detailed description of the equipment..."
                  rows={3}
                />
              </div>

              <div className="md:col-span-3 space-y-2">
                <label className="text-sm font-medium">Remarks</label>
                <Textarea
                  value={formData.remark}
                  onChange={(e) => handleChange("remark", e.target.value)}
                  placeholder="Additional notes or remarks..."
                  rows={2}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-6 mt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                <Save className="h-4 w-4" />
                {loading ? "Adding Equipment..." : "Add Equipment"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* Add Type Dialog */}
      <Dialog open={showAddType} onOpenChange={setShowAddType}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Type</DialogTitle>
            <DialogDescription>
              Create a new equipment type that will be available for selection.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Enter new type name"
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddType()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddType(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddType}>
              Add Type
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Group Dialog */}
      <Dialog open={showAddGroup} onOpenChange={setShowAddGroup}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Group</DialogTitle>
            <DialogDescription>
              Create a new machine group for the selected type: <strong>{formData.type}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Enter new group name"
              value={newGroup}
              onChange={(e) => setNewGroup(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddGroup()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddGroup(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddGroup}>
              Add Group
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}