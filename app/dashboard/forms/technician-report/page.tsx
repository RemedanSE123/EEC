"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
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

  const lineInput = "border-0 border-b border-black rounded-none px-0 py-1 h-7 text-[14px] bg-transparent focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-black"

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4 print:p-6 print:space-y-2 print:scale-[0.95] print:font-[Arial]">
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
            </div>

            {/* Right Column - Document Info */}
            <div className="text-right text-[12px] leading-snug">
              <p>
                TECHNICIAN SERVICE REPORT / ቴክኒሽያን ሰርቪስ ሪፖርት
              </p>
              <p>
                <b>Document No:</b> CSF/EEC/CONSTR/PE/021
              </p>
              <p>
                <b>Issue No:</b> 1
              </p>
              <p>
                <b>Page No:</b> 1 of 1
              </p>
            </div>
          </div>

          {/* Title Centered Below */}
          <h2 className="text-center text-lg font-bold mt-4 underline underline-offset-2">
            TECHNICIAN SERVICE REPORT / ቴክኒሽያን ሰርቪስ ሪፖርት
          </h2>
        </CardHeader>

        <CardContent className="p-4 space-y-6">
          {/* Header Information */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Job Order No. / የስራ ትዕዛዝ ቁጥር:</Label>
              <Input
                className={lineInput}
                value={formData.jobOrderNo}
                onChange={(e) => setFormData(prev => ({ ...prev, jobOrderNo: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Date / ቀን:</Label>
              <Input type="date" className={lineInput} />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">Name/Department / ስም/የስራ ክፍል:</Label>
            <Input
              className={lineInput}
              value={formData.nameDepartment}
              onChange={(e) => setFormData(prev => ({ ...prev, nameDepartment: e.target.value }))}
            />
          </div>
    <div className="space-y-2">
              <Label className="text-sm font-semibold">Technician's Name / የቴክኒሽያን ስም:</Label>
              <Input
                className={lineInput}
                value={formData.technicianName}
                onChange={(e) => setFormData(prev => ({ ...prev, technicianName: e.target.value }))}
              />
            </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Equipment Detail / የመሳሪያው መግለጫ:</Label>
            <Input
              className={lineInput}
              value={formData.equipmentDetail}
              onChange={(e) => setFormData(prev => ({ ...prev, equipmentDetail: e.target.value }))}
            />
          </div>
 
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Priority / ቅድሚያ:</Label>
              <div className="flex gap-4">
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="high" className="h-4 w-4" />
                  <span>High / ከፍተኛ</span>
                </Label>
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="medium" className="h-4 w-4" />
                  <span>Medium / መካከለኛ</span>
                </Label>
                <Label className="flex items-center gap-2">
                  <input type="radio" name="priority" value="low" className="h-4 w-4" />
                  <span>Low / ዝቅተኛ</span>
                </Label>
              </div>
   
      <div>
  <Label className="text-sm font-bold">
    Equipment Issues / የመሳሪያ ችግሮች:
  </Label>

  <table className="w-full border-collapse border border-black text-sm text-center mt-2">
    <thead>
     

      {/* Second header row for date inputs */}
      <TableRow>
        <TableCell colSpan={5} className="border border-black p-2">
          <div className="grid grid-cols-2 gap-6 text-left">
            <div className="space-y-1">
              <Label className="text-sm font-semibold">
                Technician's Arrival Date / ስራው የተጀመረበት ጊዜ:
              </Label>
              <Input
                type="datetime-local"
                className="border border-gray-400 p-1 text-sm w-full"
                value={formData.arrivalDate}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, arrivalDate: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1">
              <Label className="text-sm font-semibold">
                Estimated Completion Date / ያልቃል ተብሎ የታሰበበት ጊዜ:
              </Label>
              <Input
                type="datetime-local"
                className="border border-gray-400 p-1 text-sm w-full"
                value={formData.estimatedCompletion}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    estimatedCompletion: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        </TableCell>
      </TableRow> 
      <TableRow>
        <TableHead className="border border-black p-1 w-[8%]">No./ቁጥር</TableHead>
        <TableHead className="border border-black p-1">Chassis No./ቻንሲ ቁጥር</TableHead>
        <TableHead className="border border-black p-1">Plate/Serial No./ታርጋ/መለያ ቁጥር</TableHead>
        <TableHead className="border border-black p-1">Km/Hour/Days/ኪ.ሜ</TableHead>
        <TableHead className="border border-black p-1">Location/ቦታ</TableHead>
      </TableRow>
    </thead>

    <tbody>
      {issues.map((issue) => (
        <TableRow key={issue.id}>
          <TableCell className="border border-black p-1">{issue.id}</TableCell>
          <TableCell className="border border-black p-1">
            <Input
              className="border-0 p-0 h-6 text-sm text-center w-full"
              value={issue.chassisNo}
              onChange={(e) => {
                const newIssues = [...issues]
                newIssues[issue.id - 1].chassisNo = e.target.value
                setIssues(newIssues)
              }}
            />
          </TableCell>
          <TableCell className="border border-black p-1">
            <Input
              className="border-0 p-0 h-6 text-sm text-center w-full"
              value={issue.plateSerialNo}
              onChange={(e) => {
                const newIssues = [...issues]
                newIssues[issue.id - 1].plateSerialNo = e.target.value
                setIssues(newIssues)
              }}
            />
          </TableCell>
          <TableCell className="border border-black p-1">
            <Input
              className="border-0 p-0 h-6 text-sm text-center w-full"
              value={issue.km}
              onChange={(e) => {
                const newIssues = [...issues]
                newIssues[issue.id - 1].km = e.target.value
                setIssues(newIssues)
              }}
            />
          </TableCell>
          <TableCell className="border border-black p-1">
            <Input
              className="border-0 p-0 h-6 text-sm text-center w-full"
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
    </tbody>
  </table>
</div>

          {/* Technician's Report Section */}
          <div className="space-y-4 border-t border-black pt-6">
            <h3 className="font-bold text-lg">Technician's Report / የቴክኒሽያኑ ሪፖርት</h3>
            
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Problem or Part Causing Failure / ያጋጠመው ችግር ወይንም ለብልሽቱ መንስኤ የሆነው:</Label>
              <Textarea
                className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold">Repair/Service Actions Taken / የተደረገለት የጥገና አይነት:</Label>
              <Textarea
                className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0"
                rows={3}
              />
            </div>

           {/* Recommendations */}
          <div className="space-y-2 border-t border-black pt-6">
            <Label className="text-sm font-semibold">Recommendations / ተጨማሪ ሃሳብ:</Label>
            <Textarea
              className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0"
              rows={3}
            />
          </div>
          </div>

          {/* Dates Section */}
          <div className="grid grid-cols-3 gap-6 border-t border-black pt-6">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Date Started / የተጀመረበት ቀን:</Label>
              <Input
                type="date"
                className={lineInput}
                value={formData.dateStarted}
                onChange={(e) => setFormData(prev => ({ ...prev, dateStarted: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Date Completed / ስራው ያለቀበት ቀን:</Label>
              <Input
                type="date"
                className={lineInput}
                value={formData.dateCompleted}
                onChange={(e) => setFormData(prev => ({ ...prev, dateCompleted: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Date Returned / የተመለሰበት ቀን:</Label>
              <Input
                type="date"
                className={lineInput}
                value={formData.dateReturned}
                onChange={(e) => setFormData(prev => ({ ...prev, dateReturned: e.target.value }))}
              />
            </div>
          </div>

          {/* Additional Dates */}
         
          </div>

          {/* Priority and Recommendations */}
         
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Remark / አስተያየት:</Label>
              <Input className={lineInput} placeholder="Additional remarks" />
            </div>
   

       

          {/* Comments Section */}
          <div className="grid grid-cols-2 gap-6 border-t border-black pt-6">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Inspector Comment / የመርማሪ አስተያየት:</Label>
              <Textarea
                className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0"
                rows={3}
              />
              <div className="space-y-2 mt-4">
                <Label className="text-sm font-semibold">Inspector Name & Signature / የመርማሪ ስምና ፊርማ:</Label>
                <Input className={lineInput} placeholder="Name and signature" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">User Comment / የተጠቃሚ አስተያየት:</Label>
              <Textarea
                className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0"
                rows={3}
              />
              <div className="space-y-2 mt-4">
                <Label className="text-sm font-semibold">User Name & Signature / የተጠቃሚ ስምና ፊርማ:</Label>
                <Input className={lineInput} placeholder="Name and signature" />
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