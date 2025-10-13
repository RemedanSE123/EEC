"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Printer } from "lucide-react"

export default function TechnicianServiceReport() {
  const [formData, setFormData] = useState({
    jobOrderNo: "",
    nameDepartment: "",
    equipmentDetail: "",
    technicianName: "",
    dateStarted: "",
    dateCompleted: "",
    dateReturned: "",
    arrivalDate: "",
    estimatedCompletion: ""
  })

  const [issues, setIssues] = useState(
    Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      chassisNo: "",
      plateSerialNo: "",
      km: "",
      location: ""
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
          <h1 className="text-3xl font-bold tracking-tight">Technician Service Report</h1>
          <p className="text-muted-foreground">
            Comprehensive service and maintenance reporting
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
              <CardDescription className="text-lg">Technician Service Report</CardDescription>
            </div>
            <div className="text-sm text-right">
              <p>Document No: CSF/EEC/CONSTR/PE/024</p>
              <p>Issue No: 1</p>
              <p>Page 1 of 1</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Header Information */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="jobOrderNo" className="font-semibold">
                Job Order No.
              </Label>
              <Input
                id="jobOrderNo"
                value={formData.jobOrderNo}
                onChange={(e) => setFormData(prev => ({ ...prev, jobOrderNo: e.target.value }))}
                placeholder="Job order number"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-semibold">Date</Label>
              <Input type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nameDepartment" className="font-semibold">
              Name/Department
            </Label>
            <Input
              id="nameDepartment"
              value={formData.nameDepartment}
              onChange={(e) => setFormData(prev => ({ ...prev, nameDepartment: e.target.value }))}
              placeholder="Name and department"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="equipmentDetail" className="font-semibold">
              Equipment Detail
            </Label>
            <Input
              id="equipmentDetail"
              value={formData.equipmentDetail}
              onChange={(e) => setFormData(prev => ({ ...prev, equipmentDetail: e.target.value }))}
              placeholder="Equipment details"
            />
          </div>

          {/* Issues Table */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Equipment Issues</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">No.</TableHead>
                  <TableHead>Chassis No.</TableHead>
                  <TableHead>Plate/Serial No.</TableHead>
                  <TableHead>km/Hour/Days</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {issues.map((issue) => (
                  <TableRow key={issue.id}>
                    <TableCell>{issue.id}</TableCell>
                    <TableCell>
                      <Input
                        placeholder="Chassis number"
                        value={issue.chassisNo}
                        onChange={(e) => {
                          const newIssues = [...issues]
                          newIssues[issue.id - 1].chassisNo = e.target.value
                          setIssues(newIssues)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Plate/Serial number"
                        value={issue.plateSerialNo}
                        onChange={(e) => {
                          const newIssues = [...issues]
                          newIssues[issue.id - 1].plateSerialNo = e.target.value
                          setIssues(newIssues)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Reading"
                        value={issue.km}
                        onChange={(e) => {
                          const newIssues = [...issues]
                          newIssues[issue.id - 1].km = e.target.value
                          setIssues(newIssues)
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        placeholder="Location"
                        value={issue.location}
                        onChange={(e) => {
                          const newIssues = [...issues]
                          newIssues[issue.id - 1].location = e.target.value
                          setIssues(newIssues)
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Technician Report Section */}
          <div className="space-y-4 border-t pt-6">
            <h3 className="font-bold text-lg">Technician's Report</h3>
            
            <div className="space-y-2">
              <Label className="font-semibold">Problem or Part Causing Failure</Label>
              <Textarea
                placeholder="Describe the problem or part causing failure..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label className="font-semibold">Repair/Service Actions Taken</Label>
              <Textarea
                placeholder="Describe repair/service actions taken..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="technicianName" className="font-semibold">
                Technician's Name
              </Label>
              <Input
                id="technicianName"
                value={formData.technicianName}
                onChange={(e) => setFormData(prev => ({ ...prev, technicianName: e.target.value }))}
                placeholder="Technician name"
              />
            </div>
          </div>

          {/* Dates Section */}
          <div className="grid grid-cols-3 gap-6 border-t pt-6">
            <div className="space-y-2">
              <Label htmlFor="dateStarted" className="font-semibold">
                Date Started
              </Label>
              <Input
                id="dateStarted"
                type="date"
                value={formData.dateStarted}
                onChange={(e) => setFormData(prev => ({ ...prev, dateStarted: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateCompleted" className="font-semibold">
                Date Completed
              </Label>
              <Input
                id="dateCompleted"
                type="date"
                value={formData.dateCompleted}
                onChange={(e) => setFormData(prev => ({ ...prev, dateCompleted: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateReturned" className="font-semibold">
                Date Returned
              </Label>
              <Input
                id="dateReturned"
                type="date"
                value={formData.dateReturned}
                onChange={(e) => setFormData(prev => ({ ...prev, dateReturned: e.target.value }))}
              />
            </div>
          </div>

          {/* Additional Dates */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="arrivalDate" className="font-semibold">
                Technician's Arrival Date
              </Label>
              <Input
                id="arrivalDate"
                type="datetime-local"
                value={formData.arrivalDate}
                onChange={(e) => setFormData(prev => ({ ...prev, arrivalDate: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="estimatedCompletion" className="font-semibold">
                Estimated Completion Date
              </Label>
              <Input
                id="estimatedCompletion"
                type="datetime-local"
                value={formData.estimatedCompletion}
                onChange={(e) => setFormData(prev => ({ ...prev, estimatedCompletion: e.target.value }))}
              />
            </div>
          </div>

          {/* Priority and Remarks */}
          <div className="grid grid-cols-2 gap-6 border-t pt-6">
            <div className="space-y-2">
              <Label className="font-semibold">Priority</Label>
              <div className="flex gap-4">
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="high" className="h-4 w-4" />
                  <span>High</span>
                </Label>
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="medium" className="h-4 w-4" />
                  <span>Medium</span>
                </Label>
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="low" className="h-4 w-4" />
                  <span>Low</span>
                </Label>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold">Remark</Label>
              <Input placeholder="Additional remarks" />
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-2 border-t pt-6">
            <Label className="font-semibold">Recommendations</Label>
            <Textarea
              placeholder="Additional recommendations and comments..."
              rows={3}
            />
          </div>

          {/* Comments Section */}
          <div className="grid grid-cols-2 gap-6 border-t pt-6">
            <div className="space-y-2">
              <Label className="font-semibold">Inspector Comment</Label>
              <Textarea
                placeholder="Inspector comments..."
                rows={3}
              />
              <div className="space-y-2 mt-4">
                <Label className="font-semibold">Inspector Name & Signature</Label>
                <Input placeholder="Name and signature" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold">User Comment</Label>
              <Textarea
                placeholder="User comments..."
                rows={3}
              />
              <div className="space-y-2 mt-4">
                <Label className="font-semibold">User Name & Signature</Label>
                <Input placeholder="Name and signature" />
              </div>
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