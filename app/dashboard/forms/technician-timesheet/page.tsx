"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Printer } from "lucide-react"

export default function TechnicianTimeSheet() {
  const [formData, setFormData] = useState({
    jobOrderNo: "",
    date: new Date().toISOString().split("T")[0],
    equipment: "",
    plateNo: "",
    technicianName1: "",
    technicianName2: "",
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

  const [fuelLubricants, setFuelLubricants] = useState(
    Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      description: "",
      standard: "",
      unit: "",
      quantity: "",
      sivNo: "",
      remark: ""
    }))
  )

  const [outsourced, setOutsourced] = useState(
    Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      description: "",
      unit: "",
      quantity: "",
      reference: "",
      remark: ""
    }))
  )

  const handlePrint = () => {
    window.print()
  }

  const lineInput = "border-0 border-b border-black rounded-none px-0 py-1 h-7 text-[14px] bg-transparent focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-black"

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4 print:p-6 print:space-y-2 print:scale-[0.95] print:font-[Arial]">
      <div className="flex justify-end gap-2 print:hidden">
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-2" />
          Print
        </Button>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      <Card className="border border-black shadow-none print:shadow-none">
        <CardHeader className="border-b border-black pb-3">
          <div className="grid grid-cols-3 items-center gap-4">
            {/* Left Column - Logo */}
            <div className="flex justify-start">
              <img src="/EEC LOGO.png" alt="EEC Logo" className="h-16 w-auto" />
            </div>

            {/* Center Column - Corporation Name */}
            <div className="text-center leading-tight">
              <p className="text-[15px] font-bold">
                የኢትዮጵያ ኢንጂነሪንግ ኮርፖሬሽን - ኮንስትራክሽን
              </p>
              <p className="text-[15px] font-bold">
                Ethiopian Engineering Corporation - Construction
              </p>
              <h2 className="text-lg font-bold mt-2 underline">
                TECHNICIANS OVERALL MAINTENANCE JOB SHEET
              </h2>
            </div>

            {/* Right Column - Document Info */}
            <div className="text-right text-[12px] leading-snug">
              <p>Document No: CSF/EEC/CONSTR/PE/024</p>
              <p>Issue No: 1</p>
              <p>Page No: 1 of 1</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-6">
          {/* Top Section - Equipment Details */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold">Job Order No / የስራ ትዕዛዝ ቁጥር:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.jobOrderNo} 
                    onChange={(e) => setFormData(prev => ({ ...prev, jobOrderNo: e.target.value }))} 
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Date / ቀን:</Label>
                  <Input 
                    type="date" 
                    className={lineInput} 
                    value={formData.date} 
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))} 
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold">Equipment / የመሳሪያው አይነት:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.equipment} 
                    onChange={(e) => setFormData(prev => ({ ...prev, equipment: e.target.value }))} 
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Plate No / ታርጋ ቁጥር:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.plateNo} 
                    onChange={(e) => setFormData(prev => ({ ...prev, plateNo: e.target.value }))} 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold">Technician Name 1 / የቴክኒሽያን ስም:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.technicianName1} 
                    onChange={(e) => setFormData(prev => ({ ...prev, technicianName1: e.target.value }))} 
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Technician Name 2 / የቴክኒሽያን ስም:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.technicianName2} 
                    onChange={(e) => setFormData(prev => ({ ...prev, technicianName2: e.target.value }))} 
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-semibold">Chassis/Serial No / ቻንሲ/ሴሪያል ቁጥር:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.chassisSerialNo} 
                    onChange={(e) => setFormData(prev => ({ ...prev, chassisSerialNo: e.target.value }))} 
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Location / ቦታ:</Label>
                  <Input 
                    className={lineInput} 
                    value={formData.location} 
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Work Time Tracking Table */}
          <div>
            <Label className="text-sm font-bold">Work Time Tracking / የስራ ጊዜ መከታተያ:</Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <TableRow>
                  <TableHead className="border border-black p-1 w-[5%]">No./ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Technicians Name/የቴክኒሻን ስም</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Date/ቀን</TableHead>
                  <TableHead className="border border-black p-1">Repair/Service Work Done/የተከናወነ ጥገና</TableHead>
                  <TableHead className="border border-black p-1 w-[8%]">Start(Hr)/መጀመሪያ</TableHead>
                  <TableHead className="border border-black p-1 w-[8%]">Stop(Hr)/መጨረሻ</TableHead>
                  <TableHead className="border border-black p-1 w-[8%]">Difference/ልዩነት</TableHead>
                </TableRow>
              </thead>
              <tbody>
                {workEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="border border-black p-1">{entry.id}</TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.technicianName} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].technicianName = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input type="date" className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.date} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].date = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.workDone} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].workDone = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input type="time" className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.startTime} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].startTime = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input type="time" className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.stopTime} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].stopTime = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={entry.difference} onChange={(e) => {
                        const updated = [...workEntries]
                        updated[entry.id - 1].difference = e.target.value
                        setWorkEntries(updated)
                      }} />
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total Hours */}
          <div className="flex justify-end">
            <div className="w-48">
              <Label className="text-sm font-semibold">Total (Hr) / ጠቅላላ (ሰዓት):</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Replaced Part List */}
          <div>
            <Label className="text-sm font-bold">Replaced Part List / የተቀየሩ ክፍሎች ዝርዝር:</Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <TableRow>
                  <TableHead className="border border-black p-1 w-[5%]">No./ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Item Description/የእቃ መግለጫ</TableHead>
                  <TableHead className="border border-black p-1">Part Number/መለያ ቁጥር</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Unit/መለኪያ</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Qty/ብዛት</TableHead>
                  <TableHead className="border border-black p-1 w-[15%]">SIV No./ኤስአይቪ ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Remark/አስተያየት</TableHead>
                </TableRow>
              </thead>
              <tbody>
                {parts.map((part) => (
                  <TableRow key={part.id}>
                    <TableCell className="border border-black p-1">{part.id}</TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.description} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].description = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.partNumber} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].partNumber = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.unit} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].unit = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.quantity} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].quantity = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.sivNo} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].sivNo = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={part.remark} onChange={(e) => {
                        const updated = [...parts]
                        updated[part.id - 1].remark = e.target.value
                        setParts(updated)
                      }} />
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>

          {/* Fuel and Lubricant List */}
          <div>
            <Label className="text-sm font-bold">Fuel and Lubricant List / ነዳጅ እና ማገጃ ዘይት ዝርዝር:</Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <TableRow>
                  <TableHead className="border border-black p-1 w-[5%]">No./ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Item Description/የእቃ መግለጫ</TableHead>
                  <TableHead className="border border-black p-1">Standard/ስታንዳርድ</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Unit/መለኪያ</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Qty/ብዛት</TableHead>
                  <TableHead className="border border-black p-1 w-[15%]">SIV No./ኤስአይቪ ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Remark/አስተያየት</TableHead>
                </TableRow>
              </thead>
              <tbody>
                {fuelLubricants.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="border border-black p-1">{item.id}</TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.description} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].description = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.standard} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].standard = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.unit} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].unit = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.quantity} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].quantity = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.sivNo} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].sivNo = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={item.remark} onChange={(e) => {
                        const updated = [...fuelLubricants]
                        updated[item.id - 1].remark = e.target.value
                        setFuelLubricants(updated)
                      }} />
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>

          {/* Outsourced Maintenance */}
          <div>
            <Label className="text-sm font-bold">Outsourced Maintenance / የውጭ ጥገና:</Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <TableRow>
                  <TableHead className="border border-black p-1 w-[5%]">No./ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Service Description/የአገልግሎት መግለጫ</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Unit/መለኪያ</TableHead>
                  <TableHead className="border border-black p-1 w-[10%]">Qty/ብዛት</TableHead>
                  <TableHead className="border border-black p-1 w-[15%]">Reference No./ሪፈረንስ ቁጥር</TableHead>
                  <TableHead className="border border-black p-1">Remark/አስተያየት</TableHead>
                </TableRow>
              </thead>
              <tbody>
                {outsourced.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="border border-black p-1">{service.id}</TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={service.description} onChange={(e) => {
                        const updated = [...outsourced]
                        updated[service.id - 1].description = e.target.value
                        setOutsourced(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={service.unit} onChange={(e) => {
                        const updated = [...outsourced]
                        updated[service.id - 1].unit = e.target.value
                        setOutsourced(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={service.quantity} onChange={(e) => {
                        const updated = [...outsourced]
                        updated[service.id - 1].quantity = e.target.value
                        setOutsourced(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={service.reference} onChange={(e) => {
                        const updated = [...outsourced]
                        updated[service.id - 1].reference = e.target.value
                        setOutsourced(updated)
                      }} />
                    </TableCell>
                    <TableCell className="border border-black p-1">
                      <Input className="border-0 p-0 h-6 text-sm text-center w-full" value={service.remark} onChange={(e) => {
                        const updated = [...outsourced]
                        updated[service.id - 1].remark = e.target.value
                        setOutsourced(updated)
                      }} />
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>

          {/* Note and Signatures */}
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-semibold">Note:</Label>
              <p className="text-sm italic">I confirm that I have been working on the above listed work orders.</p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-black pt-4">
              <div>
                <Label className="text-sm font-semibold">Technician's Signature / የቴክኒሻን ፊርማ</Label>
                <Input className={lineInput} />
              </div>
              <div>
                <Label className="text-sm font-semibold">Maintenance Manager's Signature / የጥገና ማኔጅር ፊርማ</Label>
                <Input className={lineInput} />
              </div>
            </div>
          </div>

          <div className="text-center text-xs border-t border-black pt-3 text-gray-600 italic">
            Please make sure that this document is the correct version before use.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}