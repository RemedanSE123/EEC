"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Printer, Download, CalendarIcon } from "lucide-react"
import { format } from "date-fns"

export default function MaintenanceJobOrder() {
  const [today, setToday] = useState<Date>()

  useEffect(() => {
    setToday(new Date())
  }, [])

  const handlePrint = () => window.print()

  const lineInput = "border-0 border-b border-black rounded-none p-0 h-6 text-sm bg-transparent focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-black"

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
                MAINTENANCE JOB ORDER / የስራ ትዕዛዝ ማውጫ
              </p>
              <p>
                <b>Document No:</b> CSF/EEC/CONSTR/PE/014
              </p>
              <p>
                <b>Issue No:</b> 2
              </p>
              <p>
                <b>Page No:</b> 1 of 1
              </p>
            </div>
          </div>

          {/* Title Centered Below */}
          <h2 className="text-center text-lg font-bold mt-4 underline underline-offset-2">
            MAINTENANCE JOB ORDER / የስራ ትዕዛዝ ማውጫ
          </h2>
        </CardHeader>

        <CardContent className="p-4 space-y-6">
          {/* Top Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm font-semibold">Date / ቀን:</Label>
              <Input
                value={today ? format(today, "PPP") : ""}
                readOnly
                className={lineInput}
              />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-semibold">Location / ቦታ:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-semibold">Department / የስራ ክፍል:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Second Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm font-semibold">Requested By / የጠያቂው ስም:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-semibold">Equipment / የመሳሪያው አይነት:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Third Row */}
          <div className="flex justify-between gap-6">
            <div className="flex-1">
              <Label className="text-sm font-semibold">Mileage / Hour / Days / ኪ.ሜ:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-semibold">Plate / Serial No. / ታርጋ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm font-semibold">Chassis No. / ቻንሲ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Type of Maintenance */}
          <div>
            <Label className="text-sm font-semibold">Type of Maintenance / የጥገናው ዓይነት:</Label>
            <div className="flex items-center gap-6 mt-1 pl-4">
              {["Elec.", "Mech.", "BO", "PA"].map((label, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Checkbox id={label} className="rounded-full h-4 w-4 border-black" />
                  <label htmlFor={label} className="text-sm">
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Work Description */}
          <div>
            <Label className="text-sm font-semibold">Work Description / የስራው መግለጫ:</Label>
            <Textarea className="border-0 border-b border-black rounded-none p-0 min-h-[80px] resize-none bg-transparent" />
          </div>

          {/* Labour Table */}
          <div>
            <Label className="text-sm font-bold">
              Labour Hr. / ሰራተኛው የፈጀበት ሰዓት:
            </Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No./ቁጥር</th>
                  <th className="border border-black p-1">Work Description/የስራው መግለጫ</th>
                  <th className="border border-black p-1">Labour Hr./ሰራተኛው የፈጀበት ሰዓት</th>
                  <th className="border border-black p-1">Remark/አስተያየት</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i}>
                    <td className="border border-black p-1">{i + 1}</td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Required Parts */}
          <div>
            <Label className="text-sm font-bold">
              Required Parts / የተጠየቁ መለዋውጫዎች:
            </Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No.</th>
                  <th className="border border-black p-1">Description/የስራ ዝርዝር</th>
                  <th className="border border-black p-1">Part Number/መለያ ቁጥር</th>
                  <th className="border border-black p-1">Unit/መለኪያ</th>
                  <th className="border border-black p-1">Qty/ብዛት</th>
                  <th className="border border-black p-1">SIV No.</th>
                  <th className="border border-black p-1">Remark/አስተያየት</th>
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
                    <td className="border border-black p-1"></td>
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Outsourced Maintenance */}
          <div>
            <Label className="text-sm font-bold">
              Outsourced Maintenance / የውጭ ጥገና:
            </Label>
            <table className="w-full border-collapse border border-black text-sm text-center mt-2">
              <thead>
                <tr>
                  <th className="border border-black p-1 w-[10%]">No.</th>
                  <th className="border border-black p-1">Description/የስራ ዝርዝር</th>
                  <th className="border border-black p-1">Unit/መለኪያ</th>
                  <th className="border border-black p-1">Qty/ብዛት</th>
                  <th className="border border-black p-1">Reference</th>
                  <th className="border border-black p-1">Remark/አስተያየት</th>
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
                    <td className="border border-black p-1"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Signature Section */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-black">
            {[
              ["Prepared By / ያዘጋጀው:", "Signature / ፊርማ:", true],
              ["Approved By / ያፀደቀው:", "Signature / ፊርማ:", true],
              ["Order Received By / የስራ ትዕዛዝ ተቀባይ:", "Signature / ፊርማ:", false],
            ].map(([label, signatureLabel, withDate], i) => (
              <div key={i}>
                <Label className="text-sm font-semibold">{label}</Label>
                <Input className={lineInput} />
                <Label className="text-sm font-semibold mt-2 block">{signatureLabel}</Label>
                <Input className={lineInput} />
                {withDate && (
                  <>
                    <Label className="text-sm font-semibold mt-2 block">Date / ቀን:</Label>
                    <Input
                      value={today ? format(today, "PPP") : ""}
                      readOnly
                      className={lineInput}
                    />
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-black text-center text-sm">
            Please make sure that this document is the correct version before use
          </div>
        </CardContent>
      </Card>
    </div>
  )
}