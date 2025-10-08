"use client"

import { use, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, Send, Printer } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import { generateInvoicePDF, downloadPDF } from "@/lib/pdf-generator"
import { useToast } from "@/hooks/use-toast"

// Mock data
const invoiceData = {
  "INV-001": {
    id: "INV-001",
    jobId: "JOB-001",
    customer: {
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      address: "123 Main St, City, State 12345",
    },
    vehicle: {
      make: "Toyota",
      model: "Camry",
      year: 2020,
      plate: "ABC-1234",
      vin: "1HGBH41JXMN109186",
    },
    date: "2025-01-08",
    dueDate: "2025-01-22",
    status: "paid",
    paymentMethod: "Credit Card",
    paymentDate: "2025-01-08",
    services: [
      { name: "Oil Change", quantity: 1, unitPrice: 45.0, total: 45.0 },
      { name: "Oil Filter", quantity: 1, unitPrice: 12.0, total: 12.0 },
      { name: "Labor", quantity: 1, unitPrice: 80.0, total: 80.0 },
    ],
    parts: [
      { name: "Engine Oil 5W-30", quantity: 5, unitPrice: 8.99, total: 44.95 },
      { name: "Oil Filter", quantity: 1, unitPrice: 12.0, total: 12.0 },
    ],
    subtotal: 193.95,
    tax: 15.52,
    total: 209.47,
    notes: "Regular maintenance service completed. Next oil change recommended at 48,000 miles.",
  },
}

export default function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const invoice = invoiceData[id as keyof typeof invoiceData]
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const { toast } = useToast()

  const handleDownloadPDF = async () => {
    if (!invoice) return

    setIsGeneratingPDF(true)
    try {
      const items = [
        ...invoice.services.map((s) => ({
          description: s.name,
          quantity: s.quantity,
          unitPrice: s.unitPrice,
          total: s.total,
        })),
        ...invoice.parts.map((p) => ({
          description: p.name,
          quantity: p.quantity,
          unitPrice: p.unitPrice,
          total: p.total,
        })),
      ]

      const pdfData = {
        invoiceNumber: invoice.id,
        date: new Date(invoice.date).toLocaleDateString(),
        dueDate: new Date(invoice.dueDate).toLocaleDateString(),
        customer: {
          name: invoice.customer.name,
          email: invoice.customer.email,
          phone: invoice.customer.phone,
          address: invoice.customer.address,
        },
        vehicle: {
          make: invoice.vehicle.make,
          model: invoice.vehicle.model,
          year: invoice.vehicle.year.toString(),
          licensePlate: invoice.vehicle.plate,
        },
        items,
        subtotal: invoice.subtotal,
        tax: invoice.tax,
        total: invoice.total,
        notes: invoice.notes,
      }

      const pdfBlob = await generateInvoicePDF(pdfData)
      downloadPDF(pdfBlob, `Invoice-${invoice.id}.pdf`)

      toast({
        title: "PDF Downloaded",
        description: "Invoice has been downloaded successfully.",
      })
    } catch (error) {
      console.error("[v0] Error generating PDF:", error)
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  if (!invoice) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" asChild>
          <Link href="/dashboard/billing">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Billing
          </Link>
        </Button>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Invoice not found</p>
        </div>
      </div>
    )
  }

  const statusColors = {
    paid: "bg-green-600 hover:bg-green-700",
    pending: "bg-blue-600 hover:bg-blue-700",
    overdue: "bg-red-600 hover:bg-red-700",
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" asChild>
        <Link href="/dashboard/billing">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Billing
        </Link>
      </Button>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoice {invoice.id}</h1>
          <p className="text-muted-foreground">Job ID: {invoice.jobId}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" onClick={handleDownloadPDF} disabled={isGeneratingPDF}>
            <Download className="mr-2 h-4 w-4" />
            {isGeneratingPDF ? "Generating..." : "Download PDF"}
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" />
            Send Email
          </Button>
        </div>
      </div>

      {/* Invoice Card */}
      <Card>
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="EEC" width={48} height={48} className="h-12 w-auto" />
              <div>
                <h2 className="text-xl font-bold">Ethiopian Engineering Corporation</h2>
                <p className="text-sm text-muted-foreground">Garage Management System</p>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-2xl font-bold">INVOICE</h3>
              <p className="text-sm text-muted-foreground mt-1">#{invoice.id}</p>
              <Badge className={`mt-2 ${statusColors[invoice.status as keyof typeof statusColors]}`}>
                {invoice.status.toUpperCase()}
              </Badge>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Customer & Vehicle Info */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-2">Bill To:</h4>
              <p className="font-medium">{invoice.customer.name}</p>
              <p className="text-sm text-muted-foreground">{invoice.customer.email}</p>
              <p className="text-sm text-muted-foreground">{invoice.customer.phone}</p>
              <p className="text-sm text-muted-foreground mt-1">{invoice.customer.address}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Vehicle:</h4>
              <p className="font-medium">
                {invoice.vehicle.year} {invoice.vehicle.make} {invoice.vehicle.model}
              </p>
              <p className="text-sm text-muted-foreground">License Plate: {invoice.vehicle.plate}</p>
              <p className="text-sm text-muted-foreground">VIN: {invoice.vehicle.vin}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div>
              <p className="text-sm text-muted-foreground">Invoice Date</p>
              <p className="font-medium">{new Date(invoice.date).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-medium">{new Date(invoice.dueDate).toLocaleDateString()}</p>
            </div>
            {invoice.paymentDate && (
              <div>
                <p className="text-sm text-muted-foreground">Payment Date</p>
                <p className="font-medium">{new Date(invoice.paymentDate).toLocaleDateString()}</p>
              </div>
            )}
          </div>

          <Separator className="my-6" />

          {/* Services */}
          <div className="mb-6">
            <h4 className="font-semibold mb-4">Services</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-center">Quantity</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.services.map((service, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{service.name}</TableCell>
                    <TableCell className="text-center">{service.quantity}</TableCell>
                    <TableCell className="text-right">${service.unitPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-medium">${service.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Parts */}
          <div className="mb-6">
            <h4 className="font-semibold mb-4">Parts</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-center">Quantity</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.parts.map((part, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{part.name}</TableCell>
                    <TableCell className="text-center">{part.quantity}</TableCell>
                    <TableCell className="text-right">${part.unitPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-medium">${part.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Separator className="my-6" />

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-medium">${invoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%):</span>
                <span className="font-medium">${invoice.tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total:</span>
                <span className="font-bold">${invoice.total.toFixed(2)}</span>
              </div>
              {invoice.paymentMethod && (
                <div className="flex justify-between text-sm pt-2">
                  <span className="text-muted-foreground">Payment Method:</span>
                  <span className="font-medium">{invoice.paymentMethod}</span>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <>
              <Separator className="my-6" />
              <div>
                <h4 className="font-semibold mb-2">Notes</h4>
                <p className="text-sm text-muted-foreground">{invoice.notes}</p>
              </div>
            </>
          )}

          {/* Footer */}
          <Separator className="my-6" />
          <div className="text-center text-sm text-muted-foreground">
            <p>Thank you for your business!</p>
            <p className="mt-1">Ethiopian Engineering Corporation - Professional Garage Management</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
