// PDF generation utility for invoices and reports
// This uses jsPDF library for client-side PDF generation

export interface InvoiceData {
  invoiceNumber: string
  date: string
  dueDate: string
  customer: {
    name: string
    email: string
    phone: string
    address?: string
  }
  vehicle: {
    make: string
    model: string
    year: string
    licensePlate: string
  }
  items: Array<{
    description: string
    quantity: number
    unitPrice: number
    total: number
  }>
  subtotal: number
  tax: number
  total: number
  notes?: string
}

export async function generateInvoicePDF(data: InvoiceData): Promise<Blob> {
  // Dynamic import to avoid SSR issues
  const { jsPDF } = await import("jspdf")

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  let yPosition = 20

  // Header - Company Info
  doc.setFontSize(20)
  doc.setFont("helvetica", "bold")
  doc.text("Ethiopian Engineering Corporation", 20, yPosition)
  yPosition += 8

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Garage Management System", 20, yPosition)
  yPosition += 15

  // Invoice Title
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  doc.text("INVOICE", pageWidth - 20, 20, { align: "right" })

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text(`Invoice #: ${data.invoiceNumber}`, pageWidth - 20, 30, { align: "right" })
  doc.text(`Date: ${data.date}`, pageWidth - 20, 36, { align: "right" })
  doc.text(`Due Date: ${data.dueDate}`, pageWidth - 20, 42, { align: "right" })

  // Customer Info
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Bill To:", 20, yPosition)
  yPosition += 6

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text(data.customer.name, 20, yPosition)
  yPosition += 5
  doc.text(data.customer.email, 20, yPosition)
  yPosition += 5
  doc.text(data.customer.phone, 20, yPosition)
  if (data.customer.address) {
    yPosition += 5
    doc.text(data.customer.address, 20, yPosition)
  }
  yPosition += 10

  // Vehicle Info
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Vehicle:", 20, yPosition)
  yPosition += 6

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text(`${data.vehicle.year} ${data.vehicle.make} ${data.vehicle.model}`, 20, yPosition)
  yPosition += 5
  doc.text(`License Plate: ${data.vehicle.licensePlate}`, 20, yPosition)
  yPosition += 15

  // Items Table Header
  doc.setFillColor(41, 128, 185) // Teal color
  doc.rect(20, yPosition - 5, pageWidth - 40, 8, "F")
  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "bold")
  doc.text("Description", 25, yPosition)
  doc.text("Qty", pageWidth - 80, yPosition)
  doc.text("Unit Price", pageWidth - 60, yPosition)
  doc.text("Total", pageWidth - 30, yPosition, { align: "right" })
  yPosition += 10

  // Items
  doc.setTextColor(0, 0, 0)
  doc.setFont("helvetica", "normal")
  data.items.forEach((item) => {
    doc.text(item.description, 25, yPosition)
    doc.text(item.quantity.toString(), pageWidth - 80, yPosition)
    doc.text(`$${item.unitPrice.toFixed(2)}`, pageWidth - 60, yPosition)
    doc.text(`$${item.total.toFixed(2)}`, pageWidth - 30, yPosition, { align: "right" })
    yPosition += 7
  })

  yPosition += 5

  // Totals
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 8

  doc.text("Subtotal:", pageWidth - 70, yPosition)
  doc.text(`$${data.subtotal.toFixed(2)}`, pageWidth - 30, yPosition, { align: "right" })
  yPosition += 6

  doc.text("Tax:", pageWidth - 70, yPosition)
  doc.text(`$${data.tax.toFixed(2)}`, pageWidth - 30, yPosition, { align: "right" })
  yPosition += 6

  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.text("Total:", pageWidth - 70, yPosition)
  doc.text(`$${data.total.toFixed(2)}`, pageWidth - 30, yPosition, { align: "right" })

  // Notes
  if (data.notes) {
    yPosition += 15
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Notes:", 20, yPosition)
    yPosition += 6
    doc.setFont("helvetica", "normal")
    const splitNotes = doc.splitTextToSize(data.notes, pageWidth - 40)
    doc.text(splitNotes, 20, yPosition)
  }

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 20
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text("Thank you for your business!", pageWidth / 2, footerY, { align: "center" })

  return doc.output("blob")
}

export function downloadPDF(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
