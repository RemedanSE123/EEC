"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"

const mockCustomers = [
  { id: "1", name: "John Smith", vehicles: ["2020 Toyota Camry - ABC-1234", "2019 Honda CR-V - XYZ-5678"] },
  { id: "2", name: "Sarah Johnson", vehicles: ["2019 Honda Civic - DEF-9012"] },
  { id: "3", name: "Michael Brown", vehicles: ["2021 Ford F-150 - GHI-3456"] },
  { id: "4", name: "Emily Davis", vehicles: ["2018 BMW 3 Series - JKL-7890"] },
  { id: "5", name: "David Wilson", vehicles: ["2022 Tesla Model 3 - MNO-2345"] },
]

const mockMechanics = [
  { id: "1", name: "Mike Johnson" },
  { id: "2", name: "Tom Anderson" },
  { id: "3", name: "Sarah Williams" },
]

const commonServices = [
  "Oil Change",
  "Brake Inspection",
  "Tire Rotation",
  "Engine Diagnostic",
  "Transmission Service",
  "Battery Replacement",
  "Air Filter Replacement",
  "Wheel Alignment",
]

export default function NewJobPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    customerId: "",
    vehicle: "",
    mechanicId: "",
    priority: "normal",
    estimatedCompletion: "",
    customerNotes: "",
    vehicleIssues: "",
  })
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [customService, setCustomService] = useState("")

  const selectedCustomer = mockCustomers.find((c) => c.id === formData.customerId)

  const handleAddService = (service: string) => {
    if (!selectedServices.includes(service)) {
      setSelectedServices([...selectedServices, service])
    }
  }

  const handleAddCustomService = () => {
    if (customService && !selectedServices.includes(customService)) {
      setSelectedServices([...selectedServices, customService])
      setCustomService("")
    }
  }

  const handleRemoveService = (service: string) => {
    setSelectedServices(selectedServices.filter((s) => s !== service))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would save to database
    console.log("Creating job:", { ...formData, services: selectedServices })
    router.push("/dashboard/jobs")
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" asChild>
        <Link href="/dashboard/jobs">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Jobs
        </Link>
      </Button>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Work Order</h1>
        <p className="text-muted-foreground">Fill in the details to create a new service job</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Customer & Vehicle Information */}
          <Card>
            <CardHeader>
              <CardTitle>Customer & Vehicle</CardTitle>
              <CardDescription>Select the customer and vehicle for this job</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="customer">Customer</Label>
                <Select
                  value={formData.customerId}
                  onValueChange={(value) => setFormData({ ...formData, customerId: value, vehicle: "" })}
                  required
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

              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle</Label>
                <Select
                  value={formData.vehicle}
                  onValueChange={(value) => setFormData({ ...formData, vehicle: value })}
                  disabled={!formData.customerId}
                  required
                >
                  <SelectTrigger id="vehicle">
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCustomer?.vehicles.map((vehicle, idx) => (
                      <SelectItem key={idx} value={vehicle}>
                        {vehicle}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mechanic">Assign Mechanic</Label>
                <Select
                  value={formData.mechanicId}
                  onValueChange={(value) => setFormData({ ...formData, mechanicId: value })}
                >
                  <SelectTrigger id="mechanic">
                    <SelectValue placeholder="Select mechanic (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockMechanics.map((mechanic) => (
                      <SelectItem key={mechanic.id} value={mechanic.id}>
                        {mechanic.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>Set priority and estimated completion</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger id="priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedCompletion">Estimated Completion Date</Label>
                <Input
                  id="estimatedCompletion"
                  type="date"
                  value={formData.estimatedCompletion}
                  onChange={(e) => setFormData({ ...formData, estimatedCompletion: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleIssues">Vehicle Issues</Label>
                <Textarea
                  id="vehicleIssues"
                  placeholder="Describe the issues reported by the customer..."
                  value={formData.vehicleIssues}
                  onChange={(e) => setFormData({ ...formData, vehicleIssues: e.target.value })}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Services */}
        <Card>
          <CardHeader>
            <CardTitle>Services</CardTitle>
            <CardDescription>Select or add services to be performed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Common Services</Label>
              <div className="flex flex-wrap gap-2">
                {commonServices.map((service) => (
                  <Button
                    key={service}
                    type="button"
                    variant={selectedServices.includes(service) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleAddService(service)}
                  >
                    {service}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="customService">Add Custom Service</Label>
              <div className="flex gap-2">
                <Input
                  id="customService"
                  placeholder="Enter custom service..."
                  value={customService}
                  onChange={(e) => setCustomService(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddCustomService()
                    }
                  }}
                />
                <Button type="button" onClick={handleAddCustomService}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {selectedServices.length > 0 && (
              <div className="space-y-2">
                <Label>Selected Services</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedServices.map((service) => (
                    <Badge key={service} variant="secondary" className="gap-1">
                      {service}
                      <button type="button" onClick={() => handleRemoveService(service)} className="ml-1">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Customer Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Notes</CardTitle>
            <CardDescription>Any additional information or special instructions</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              id="customerNotes"
              placeholder="Enter any additional notes..."
              value={formData.customerNotes}
              onChange={(e) => setFormData({ ...formData, customerNotes: e.target.value })}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-4">
          <Button type="button" variant="outline" asChild>
            <Link href="/dashboard/jobs">Cancel</Link>
          </Button>
          <Button type="submit">Create Work Order</Button>
        </div>
      </form>
    </div>
  )
}
