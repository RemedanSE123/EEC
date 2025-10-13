"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Printer } from "lucide-react"

export default function TechnicianTimeSheet() {
  const [formData, setFormData] = useState({
    equipment: "",
    date: "",
    technicianName: "",
    chassisSerialNo: "",
    location: ""
  })

  const [workEntries, setWorkEntries] = useState(
    Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      technicianName: "",
      date: "",
      workDone: "",
      startTime: "",
      stopTime: "",
      difference: ""
    }))
  )

  const [parts, setParts] = useState(
    Array.from({ length: 6 }, (_, i) => ({
      id: i + 1,
      description: "",
      partNumber: "",
      unit: "",
      quantity: "",
      sivNo: "",
      remark: ""
    }))
  )

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Technician Job Time Sheet</h1>
          <p className="text-muted-foreground">
            Technician work hours and maintenance tracking
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Form */}
      <Card className="print:shadow-none">
        <CardHeader className="text-center border-b print:border-b-2">
          <div className="flex items-center justify-between mb-4">
            <img 
              src="/EEC LOGO.png" 
              alt="EEC Logo" 
              className="h-16 w-16 object-contain"
            />
            <div className="text-center flex-1">
              <CardTitle className="text-2xl font-bold">Ethiopia Engineering Corporation</CardTitle>
              <CardDescription className="text-lg">Technician Overall Maintenance Job Sheet</CardDescription>
              <CardDescription className="text-md">July 2024</CardDescription>
            </div>
            <div className="text-sm text-right">
              <p>Document No: CSF/EEC/CONSTR/PE/023</p>
              <p>Issue No: 1</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Equipment Details */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="equipment" className="font-semibold">
                Equipment
              </Label>
              <Input
                id="equipment"
                value={formData.equipment}
                onChange={(e) => setFormData(prev => ({ ...prev, equipment: e.target.value }))}
                placeholder="Equipment details"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="font-semibold">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="technicianName" className="font-semibold">
                Technician Name
              </Label>
              <Input
                id="technicianName"
                value={formData.technicianName}
                onChange={(e) => setFormData(prev => ({ ...prev, technicianName: e.target.value }))}
                placeholder="Technician name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="chassisSerialNo" className="font-semibold">
                Chassis/Serial No.
              </Label>
              <Input
                id="chassisSerialNo"
                value={formData.chassisSerialNo}
                onChange={(e) => setFormData(prev => ({ ...prev, chassisSerialNo: e.target.value }))}
                placeholder="Chassis/Serial number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="font-semibold">
              Location
            </Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="Work location"
            />
          </div>

          {/* Work Time Tracking Table */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Work Time Tracking</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">No.</TableHead>
                  <TableHead>Technician Name</TableHead>
                  <TableHead className="w-32">Date</TableHead>
                  <TableHead>Repair/Service Work Done</TableHead>
                  <TableHead className="w-24">Start (Hr)</TableHead>
                  <TableHead className="w-24">Stop (Hr)</TableHead>
                  <TableHead className="w-24">Difference</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.id}</TableCell>
                    <TableCell>
                      <Input
                        placeholder="Technician name"
                        value={entry.technicianName}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].technicianName = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="date"
                        value={entry.date}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].date = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Work description"
                        value={entry.workDone}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].workDone = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="time"
                        value={entry.startTime}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].startTime = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="time"
                        value={entry.stopTime}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].stopTime = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Hours"
                        value={entry.difference}
                        onChange={(e) => {
                          const newEntries = [...workEntries]
                          newEntries[entry.id - 1].difference = e.target.value
                          setWorkEntries(newEntries)
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Total Hours Worked: <span className="font-semibold">0</span>
              </div>
              <Button type="button" variant="outline" size="sm">
                Calculate Total
              </Button>
            </div>
          </div>

          {/* Replaced Parts Table */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Replaced Part List</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">No.</TableHead>
                  <TableHead>Item Description</TableHead>
                  <TableHead className="w-32">Part Number</TableHead>
                  <TableHead className="w-24">Unit</TableHead>
                  <TableHead className="w-20">Qty</TableHead>
                  <TableHead className="w-32">STV No.</TableHead>
                  <TableHead>Remark</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parts.map((part) => (
                  <TableRow key={part.id}>
                    <TableCell>{part.id}</TableCell>
                    <TableCell>
                      <Input
                        placeholder="Item description"
                        value={part.description}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].description = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Part number"
                        value={part.partNumber}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].partNumber = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Unit"
                        value={part.unit}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].unit = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Qty"
                        value={part.quantity}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].quantity = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="STV No."
                        value={part.sivNo}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].sivNo = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Remarks"
                        value={part.remark}
                        onChange={(e) => {
                          const newParts = [...parts]
                          newParts[part.id - 1].remark = e.target.value
                          setParts(newParts)
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-6 border-t pt-6">
            <div className="space-y-2">
              <Label className="font-semibold">Technician Signature</Label>
              <Input placeholder="Signature" />
              <p className="text-sm text-muted-foreground mt-2">
                I confirm that I have been working on the above listed work orders.
              </p>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold">Maintenance Manager Signature</Label>
              <Input placeholder="Signature" />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t">
            <Button type="button" className="flex-1" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print Form
            </Button>
            <Button type="button" className="flex-1 bg-green-600 hover:bg-green-700">
              <Download className="h-4 w-4 mr-2" />
              Save & Download
            </Button>
          </div>

          {/* Footer Note */}
          <div className="text-center text-sm text-muted-foreground border-t pt-4">
            <p>Please make sure that this document is the correct version before use</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}