"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, Download, Printer } from "lucide-react"
import { format } from "date-fns"

export default function MaintenanceRequestForm() {
  const [requestDate, setRequestDate] = useState<Date>()
  const [reviewedDate, setReviewedDate] = useState<Date>()

  useEffect(() => {
    const today = new Date()
    setRequestDate(today)
    setReviewedDate(today)
  }, [])

  const handlePrint = () => window.print()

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
                MAINTENANCE REQUEST FORM / የጥገና መጠየቂያ
              </p>
              <p>
                <b>Document No:</b> CSF/EEC/CONSTR/PE/007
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
            MAINTENANCE REQUEST FORM / የጥገና መጠየቂያ
          </h2>
        </CardHeader>

        <CardContent className="p-4 space-y-6">
          {/* Section 1 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-semibold">Requested Department / የጠየቀው ዲፓርትመንት:</Label>
              <Input className={lineInput} />
            </div>
            <div>
              <Label className="text-sm font-semibold">Name & Signature / ስምና ፊርማ:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-semibold">Equipment Type / የመሳሪያው አይነት:</Label>
              <Input className={lineInput} />
            </div>
            <div>
              <Label className="text-sm font-semibold">Serial No. / Plate No. / ሴሪያል / ታርጋ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Section 3 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-semibold">Work Location / ስራው የሚከናወንበት ቦታ:</Label>
              <Input className={lineInput} />
            </div>
            <div>
              <Label className="text-sm font-semibold">Current Km / ያለበት ኪ.ሜ:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          {/* Section 5 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-semibold">Date of Request / የተጠየቀበት ቀን:</Label>
              <div className="flex items-center justify-between border-b border-black h-7 text-[14px]">
                {requestDate ? format(requestDate, "PPP") : ""}
                <CalendarIcon className="h-4 w-4 opacity-50 print:hidden" />
              </div>
            </div>
            <div>
              <Label className="text-sm font-semibold">Job Order No. / የስራ ትዕዛዝ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>
          
          {/* Section 4 */}
          <div>
            <Label className="text-sm font-semibold">Task of Work / የሚሰራው ስራ:</Label>
            <Textarea className="border-0 border-b border-black rounded-none px-0 min-h-[80px] resize-none bg-transparent focus-visible:ring-0" />
          </div>


          {/* Section 6 - Request Priority */}
          <div>
            <Label className="text-sm font-semibold">Request Priority / የጥያቄው ቅድሚያ ደረጃ:</Label>
            <div className="mt-2 pl-4 space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="high" className="h-4 w-4 rounded-full border-black" />
                <label htmlFor="high" className="text-sm">
                  High / ከፍተኛ - Must be done within 24 hrs.
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="medium" className="h-4 w-4 rounded-full border-black" />
                <label htmlFor="medium" className="text-sm">
                  Medium / መካከለኛ - Within the week.
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="low" className="h-4 w-4 rounded-full border-black" />
                <label htmlFor="low" className="text-sm">
                  Low / ዝቅተኛ - When you get a chance.
                </label>
              </div>
            </div>
          </div>

          {/* Office Use Section */}
          <div className="border-t border-black pt-6 space-y-6 mt-4">
            <Label className="text-sm font-bold">For office use only / በዲፓርትመንቱ የሚሞላ:</Label>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-semibold">Date Reviewed / የተገመገመበት ቀን:</Label>
                <div className="flex items-center justify-between border-b border-black h-7 text-[14px]">
                  {reviewedDate ? format(reviewedDate, "PPP") : ""}
                  <CalendarIcon className="h-4 w-4 opacity-50 print:hidden" />
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold">Priority Assigned / ቅድሚያ የተሰጠው:</Label>
                <Input className={lineInput} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-semibold">Authorized By / የፈቀደው ስም:</Label>
                <Input className={lineInput} />
              </div>
              <div>
                <Label className="text-sm font-semibold">Signature / ፊርማ:</Label>
                <Input className={lineInput} />
              </div>
            </div>

            <div>
              <Label className="text-sm font-semibold">Comment / አስተያየት:</Label>
              <Textarea className="border-0 border-b border-black rounded-none px-0 min-h-[70px] resize-none bg-transparent focus-visible:ring-0" />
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