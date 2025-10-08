"use client"

import { use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Mail, Phone, MapPin, Car, ClipboardList, Calendar } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Mock data
const customerData = {
  "1": {
    id: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, City, State 12345",
    joinDate: "2023-03-15",
    vehicles: [
      { id: "V1", make: "Toyota", model: "Camry", year: 2020, plate: "ABC-1234", vin: "1HGBH41JXMN109186" },
      { id: "V2", make: "Honda", model: "CR-V", year: 2019, plate: "XYZ-5678", vin: "2HGBH41JXMN109187" },
    ],
    serviceHistory: [
      {
        id: "J1",
        date: "2025-01-05",
        service: "Oil Change & Inspection",
        vehicle: "Toyota Camry",
        status: "Completed",
        amount: "$89.99",
      },
      {
        id: "J2",
        date: "2024-12-20",
        service: "Brake Pad Replacement",
        vehicle: "Honda CR-V",
        status: "Completed",
        amount: "$245.00",
      },
      {
        id: "J3",
        date: "2024-11-15",
        service: "Tire Rotation",
        vehicle: "Toyota Camry",
        status: "Completed",
        amount: "$45.00",
      },
      {
        id: "J4",
        date: "2024-10-08",
        service: "Engine Diagnostic",
        vehicle: "Honda CR-V",
        status: "Completed",
        amount: "$120.00",
      },
    ],
  },
}

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const customer = customerData[id as keyof typeof customerData]

  if (!customer) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" asChild>
          <Link href="/dashboard/customers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Customers
          </Link>
        </Button>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Customer not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" asChild>
        <Link href="/dashboard/customers">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Customers
        </Link>
      </Button>

      {/* Customer Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{customer.name}</h1>
          <p className="text-muted-foreground">Customer since {new Date(customer.joinDate).toLocaleDateString()}</p>
        </div>
        <Button>Edit Customer</Button>
      </div>

      {/* Contact Information */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Email</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{customer.email}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Phone</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{customer.phone}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Address</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{customer.address}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Services</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customer.serviceHistory.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Vehicles */}
      <Card>
        <CardHeader>
          <CardTitle>Vehicles</CardTitle>
          <CardDescription>Registered vehicles for this customer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {customer.vehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Car className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span>Plate: {vehicle.plate}</span>
                      <span>VIN: {vehicle.vin}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/dashboard/vehicles/${vehicle.id}`}>View Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service History */}
      <Card>
        <CardHeader>
          <CardTitle>Service History</CardTitle>
          <CardDescription>Complete service record for this customer</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customer.serviceHistory.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {new Date(service.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="font-medium">{service.service}</TableCell>
                  <TableCell className="text-muted-foreground">{service.vehicle}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-600 hover:bg-green-700">{service.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{service.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
