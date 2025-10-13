"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, Printer, Download } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function MaintenanceJobOrder() {
  const [today, setToday] = useState<Date>()

  useEffect(() => {
    setToday(new Date())
  }, [])

  const handlePrint = () => window.print()

  const lineInput =
    "border-0 border-b border-black rounded-none p-0 h-6 text-sm bg-transparent focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-black"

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
        <CardHeader className="p-4 pb-2 border-b border-black">
          <div className="flex justify-between items-start">
            <div className="flex items-start">
              <img src="/EEC LOGO.png" alt="EEC Logo" className="h-14 w-auto mr-4" />
              <div>
                <p className="text-[13px] font-bold leading-tight">
                  የኢትዮጵያ ኢንጂነሪንግ ኮርፖሬሽን - ኮንስትራክሽን
                </p>
                <p className="text-[13px] font-bold leading-tight">
                  Ethiopian Engineering Corporation - Construction
                </p>
              </div>
            </div>
            <div className="text-[11px] text-right leading-tight">
              <p>Document No: <b>CSF/EEC/CONSTR/PE/014</b></p>
              <p>Issue No: <b>2</b></p>
              <p>Page No: <b>1 of 1</b></p>
            </div>
          </div>
          <h2 className="text-center text-lg font-bold mt-3 underline">
            MAINTENANCE JOB ORDER / የስራ ትዕዛዝ ማውጫ
          </h2>
        </CardHeader>

        <CardContent className="p-4 space-y-4">
          {/* Top Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm">Date / ቀን:</Label>
              <Input
                value={today ? format(today, "PPP") : ""}
                readOnly
                className={lineInput}
              />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Location / ቦታ:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Department / የስራ ክፍል:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Second Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm">Requested By / የጠያቂው ስም:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Equipment / የመሳሪያው አይነት:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Third Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm">Mileage / Hour / Days / ኪ.ሜ:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Plate / Serial No. / ታርጋ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Chassis No. / ቻንሲ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Type of Maintenance */}
          <div>
            <Label className="text-sm">Type of Maintenance / የጥገናው ዓይነት:</Label>
            <div className="flex items-center gap-6 mt-1 pl-4">
              <div className="flex items-center gap-2">
                <Checkbox id="elec" className="rounded-full h-4 w-4" />
                <label htmlFor="elec" className="text-sm">Elec.</label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="mech" className="rounded-full h-4 w-4" />
                <label htmlFor="mech" className="text-sm">Mech.</label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="bo" className="rounded-full h-4 w-4" />
                <label htmlFor="bo" className="text-sm">BO</label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="pa" className="rounded-full h-4 w-4" />
                <label htmlFor="pa" className="text-sm">PA</label>
              </div>
            </div>
          </div>

          {/* Work Description */}
          <div>
            <Label className="text-sm">Work Description / የስራው መግለጫ:</Label>
            <Textarea className="border-0 border-b border-black rounded-none p-0 min-h-[80px] resize-none bg-transparent" />
          </div>

          {/* Labour Table */}
          <div>
            <Label className="text-sm font-semibold">Labour Hr. / ሰራተኛው የፈጀበት ሰዓት:</Label>
            <table className="w-full border-collapse text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No.</th>
                  <th className="border border-black p-1">Name</th>
                  <th className="border border-black p-1">Hours</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i}>
                    <td className="border border-black p-1">{i + 1}</td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Required Parts */}
          <div>
            <Label className="text-sm font-semibold">Required Parts / የተጠየቁ መለዋውጫዎች:</Label>
            <table className="w-full border-collapse text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No.</th>
                  <th className="border border-black p-1">Part Number</th>
                  <th className="border border-black p-1">Unit</th>
                  <th className="border border-black p-1">Qty</th>
                  <th className="border border-black p-1">SIV No.</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td className="border border-black p-1">{i + 1}</td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Outsourced Maintenance */}
          <div>
            <Label className="text-sm font-semibold">Outsourced Maintenance / የውጭ ጥገና:</Label>
            <table className="w-full border-collapse text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No.</th>
                  <th className="border border-black p-1">Description</th>
                  <th className="border border-black p-1">Unit</th>
                  <th className="border border-black p-1">Qty</th>
                  <th className="border border-black p-1">Reference</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i}>
                    <td className="border border-black p-1">{i + 1}</td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Signature Section */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-black">
            <div>
              <Label className="text-sm">Prepared By / ያዘጋጀው:</Label>
              <Input className={lineInput} />
              <Label className="text-sm mt-2 block">Date / ቀን:</Label>
              <Input
                value={today ? format(today, "PPP") : ""}
                readOnly
                className={lineInput}
              />
            </div>
            <div>
              <Label className="text-sm">Approved By / ያፀደቀው:</Label>
              <Input className={lineInput} />
              <Label className="text-sm mt-2 block">Date / ቀን:</Label>
              <Input
                value={today ? format(today, "PPP") : ""}
                readOnly
                className={lineInput}
              />
            </div>
            <div>
              <Label className="text-sm">Order Received By / የስራ ትዕዛዝ ተቀባይ:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          <div className="pt-4 border-t border-black text-center text-sm">
            Please make sure that this document is the correct version before use
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
