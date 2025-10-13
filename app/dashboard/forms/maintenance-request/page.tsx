"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Download, Printer } from "lucide-react"
import { cn } from "@/lib/utils"

export default function MaintenanceRequestForm() {
  const [requestDate, setRequestDate] = useState<Date>()
  const [reviewedDate, setReviewedDate] = useState<Date>()

  useEffect(() => {
    const today = new Date()
    setRequestDate(today)
    setReviewedDate(today)
  }, [])

  const handlePrint = () => window.print()

  const lineInput =
    "border-0 border-b border-black rounded-none p-0 h-6 text-sm bg-transparent focus-visible:ring-0 focus-visible:border-b-2 focus-visible:border-black"

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4 print:p-6 print:space-y-2 print:scale-[0.95] print:font-[Arial]">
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
              <p>Document No: <b>CSF/EEC/CONSTR/PE/007</b></p>
              <p>Issue No: <b>2</b></p>
              <p>Page No: <b>1 of 1</b></p>
            </div>
          </div>
          <h2 className="text-center text-lg font-bold mt-3 underline">
            MAINTENANCE REQUEST FORM / የጥገና መጠየቂያ
          </h2>
        </CardHeader>

        <CardContent className="p-4 space-y-4">
          <div className="flex justify-between gap-8">
            <div className="flex-1">
              <Label className="text-sm">Requested Department / የጠየቀው ዲፓርትመንት:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Name & Signature / ስምና ፊርማ:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          <div className="flex justify-between gap-8">
            <div className="flex-1">
              <Label className="text-sm">Equipment Type / የመሳሪያው አይነት:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Serial No. / Plate No. / ሴሪያል / ታርጋ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          <div className="flex justify-between gap-8">
            <div className="flex-1">
              <Label className="text-sm">Work Location / ስራው የሚከናወንበት ቦታ:</Label>
              <Input className={lineInput} />
            </div>
            <div className="flex-1">
              <Label className="text-sm">Current Km / ያለበት ኪ.ሜ:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          <div>
            <Label className="text-sm">Task of Work / የሚሰራው ስራ:</Label>
            <Textarea className="border-0 border-b border-black rounded-none p-0 min-h-[70px] resize-none bg-transparent" />
          </div>

          <div className="flex justify-between gap-8">
            <div className="flex-1">
              <Label className="text-sm">Date of Request / የተጠየቀበት ቀን:</Label>
              <Button
                variant="outline"
                className={cn(
                  "w-full border-0 border-b border-black rounded-none p-0 text-left font-normal h-6 bg-transparent",
                  !requestDate && "text-muted-foreground"
                )}
              >
                {requestDate ? format(requestDate, "PPP") : ""}
                <CalendarIcon className="ml-auto h-4 w-4 opacity-50 print:hidden" />
              </Button>
            </div>
            <div className="flex-1">
              <Label className="text-sm">Job Order No. / የስራ ትዕዛዝ ቁጥር:</Label>
              <Input className={lineInput} />
            </div>
          </div>

          <div>
            <Label className="text-sm">Request Priority / የጥያቄው ቅድሚያ ደረጃ:</Label>
            <div className="space-y-2 pl-4 mt-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="high" className="h-4 w-4 rounded-full" />
                <label htmlFor="high" className="text-sm leading-none">
                  High / ከፍተኛ - Must be done within 24 hrs.
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="medium" className="h-4 w-4 rounded-full" />
                <label htmlFor="medium" className="text-sm leading-none">
                  Medium / መካከለኛ - Within the week.
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="low" className="h-4 w-4 rounded-full" />
                <label htmlFor="low" className="text-sm leading-none">
                  Low / ዝቅተኛ - When you get a chance.
                </label>
              </div>
            </div>
          </div>

          <div className="border-t border-black pt-4 space-y-4">
            <Label className="text-sm">For office use only / በዲፓርትመንቱ የሚሞላ:</Label>

            <div className="flex justify-between gap-8">
              <div className="flex-1">
                <Label className="text-sm">Date Reviewed / የተገመገመበት ቀን:</Label>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full border-0 border-b border-black rounded-none p-0 text-left font-normal h-6 bg-transparent",
                    !reviewedDate && "text-muted-foreground"
                  )}
                >
                  {reviewedDate ? format(reviewedDate, "PPP") : ""}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50 print:hidden" />
                </Button>
              </div>
              <div className="flex-1">
                <Label className="text-sm">Priority Assigned / ቅድሚያ የተሰጠው:</Label>
                <Input className={lineInput} />
              </div>
            </div>

            <div className="flex justify-between gap-8">
              <div className="flex-1">
                <Label className="text-sm">Authorized By / የፈቀደው ስም:</Label>
                <Input className={lineInput} />
              </div>
              <div className="flex-1">
                <Label className="text-sm">Signature / ፊርማ:</Label>
                <Input className={lineInput} />
              </div>
            </div>

            <div>
              <Label className="text-sm">Comment / አስተያየት:</Label>
              <Textarea className="border-0 border-b border-black rounded-none p-0 min-h-[60px] resize-none bg-transparent" />
            </div>
          </div>

          <div className="text-center text-sm border-t border-black pt-4">
            Please make sure that this document is the correct version before use
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
