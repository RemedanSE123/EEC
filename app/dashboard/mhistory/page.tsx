// app/dashboard/history/page.tsx
"use client"

import { useState, useEffect } from "react"
import { Search, Download, Calendar, Hash, Barcode, AlertTriangle, X } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface JobOrder {
  job_order_number: string
  date: string | null
  location: string | null
  equipment: string
  owner: string
  plate_serial_number: string
  kilometer_or_hour: string | null
  service_repair_work_done: string
  total_cost: number
  status: string | null
}

interface ReplacedItem {
  id: number
  job_order_number: string
  replaced_item_description: string
  replaced_part_number: string | null
  replaced_unit: string | null
  qty: number
  unit_cost: number
  total_cost: number
}

interface JobOrderWithItems extends JobOrder {
  replaced_items: ReplacedItem[]
}

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState("plate_serial_number")
  const [jobOrders, setJobOrders] = useState<JobOrderWithItems[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  // Fetch job orders only when search term is provided
  const fetchJobOrders = async (search?: string, type?: string) => {
    // Don't fetch if search term is empty
    if (!search || !search.trim()) {
      setJobOrders([])
      setHasSearched(false)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      params.append('search', search.trim())
      params.append('searchType', type || searchType)

      const response = await fetch(`/api/mhistory?${params.toString()}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }
      
      const data = await response.json()
      setJobOrders(data)
      setHasSearched(true)
    } catch (err) {
      console.error('Error fetching job orders:', err)
      setError('Failed to load maintenance records. Please try again.')
      setHasSearched(true)
    } finally {
      setLoading(false)
    }
  }

  // Auto-search with debounce when search term changes
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobOrders(searchTerm, searchType)
    }, 300) // 300ms debounce for faster response

    return () => clearTimeout(timer)
  }, [searchTerm, searchType])

  const handleSearch = () => {
    fetchJobOrders(searchTerm, searchType)
  }

  const handleClearSearch = () => {
    setSearchTerm("")
    setJobOrders([])
    setHasSearched(false)
    setError(null)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return 'Invalid Date'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const getSearchPlaceholder = () => {
    switch (searchType) {
      case 'plate_serial_number':
        return 'e.g., 03-ET-52858'
      case 'job_order_number':
        return 'e.g., 1, 2, 3...'
      case 'equipment':
        return 'e.g., Toyota LC Prado'
      case 'service_work':
        return 'e.g., Tire Replacement'
      default:
        return 'Enter search term...'
    }
  }

  const getStatusColor = (status: string | null) => {
    if (!status) return 'secondary'
    
    switch (status.toLowerCase()) {
      case 'completed':
        return 'default'
      case 'in progress':
        return 'secondary'
      case 'pending':
        return 'outline'
      case 'urgent':
        return 'destructive'
      default:
        return 'secondary'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance History</h1>
          <p className="text-muted-foreground">
            Search maintenance records by plate number, job order, equipment, or service description
          </p>
        </div>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle>Search Maintenance Records</CardTitle>
          <CardDescription>
            {hasSearched 
              ? `Searching by ${searchType.replace('_', ' ')} - ${jobOrders.length} records found`
              : "Enter search criteria to display maintenance records"
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={searchType} onValueChange={setSearchType}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Search by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plate_serial_number">Plate Number</SelectItem>
                <SelectItem value="job_order_number">Job Order Number</SelectItem>
                <SelectItem value="equipment">Equipment Type</SelectItem>
                <SelectItem value="service_work">Service Description</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder={getSearchPlaceholder()}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 pr-10"
                />
                {searchTerm && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <Button onClick={handleSearch} disabled={loading || !searchTerm.trim()}>
                <Search className="h-4 w-4 mr-2" />
                {loading ? 'Searching...' : 'Search'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="text-red-700 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Section - Only show when we have search results or are loading */}
      {(loading || hasSearched) && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Maintenance Records</CardTitle>
              <CardDescription>
                {loading 
                  ? "Searching..." 
                  : jobOrders.length === 0 
                    ? `No records found for "${searchTerm}"`
                    : `${jobOrders.length} record${jobOrders.length !== 1 ? 's' : ''} found for "${searchTerm}"`
                }
              </CardDescription>
            </div>
            {jobOrders.length > 0 && (
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="text-muted-foreground mt-2">Searching records...</p>
              </div>
            ) : jobOrders.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-muted-foreground mb-4">
                  No maintenance records found for your search criteria.
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• Check for typos in your search term</p>
                  <p>• Try a different search type</p>
                  <p>• Use broader search terms</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {jobOrders.map((order) => (
                  <Card key={order.job_order_number} className="overflow-hidden border-l-4 border-l-primary hover:shadow-md transition-shadow">
                    <CardHeader className="bg-muted/50 pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-start gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <Hash className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              Job Order: {order.job_order_number}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-4 mt-1 flex-wrap">
                              <span className="flex items-center gap-1 bg-background px-2 py-1 rounded-md">
                                <Barcode className="h-3 w-3" />
                                {order.plate_serial_number}
                              </span>
                              <span className="flex items-center gap-1 bg-background px-2 py-1 rounded-md">
                                <Calendar className="h-3 w-3" />
                                {formatDate(order.date)}
                              </span>
                              {order.location && (
                                <span className="flex items-center gap-1 bg-background px-2 py-1 rounded-md">
                                  📍 {order.location}
                                </span>
                              )}
                              {order.status && (
                                <Badge variant={getStatusColor(order.status)} className="ml-1">
                                  {order.status}
                                </Badge>
                              )}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-base px-3 py-1">
                            {formatCurrency(order.total_cost)}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-muted-foreground">Equipment</h4>
                          <p className="font-medium">{order.equipment}</p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-muted-foreground">Owner</h4>
                          <p className="font-medium">{order.owner}</p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-muted-foreground">Location</h4>
                          <p className="font-medium">{order.location || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-muted-foreground">Mileage/Hours</h4>
                          <p className="font-medium">{order.kilometer_or_hour || 'N/A'}</p>
                        </div>
                      </div>
                      
                      <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">Service Performed</h4>
                        <p className="text-sm">{order.service_repair_work_done}</p>
                      </div>

                      {order.replaced_items && order.replaced_items.length > 0 && (
                        <div className="border rounded-lg overflow-hidden">
                          <div className="bg-muted/50 px-4 py-2 border-b">
                            <h4 className="font-semibold text-sm">
                              Replaced Parts 
                              <Badge variant="outline" className="ml-2">
                                {order.replaced_items.length}
                              </Badge>
                            </h4>
                          </div>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="font-semibold">Item Description</TableHead>
                                <TableHead className="font-semibold">Part Number</TableHead>
                                <TableHead className="font-semibold">Qty</TableHead>
                                <TableHead className="font-semibold">Unit Cost</TableHead>
                                <TableHead className="font-semibold">Total</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {order.replaced_items.map((item) => (
                                <TableRow key={item.id} className="hover:bg-muted/50">
                                  <TableCell className="font-medium">
                                    {item.replaced_item_description}
                                  </TableCell>
                                  <TableCell>
                                    <Badge variant="outline" className="font-mono">
                                      {item.replaced_part_number || 'N/A'}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <span className="font-medium">
                                      {item.qty} {item.replaced_unit || ''}
                                    </span>
                                  </TableCell>
                                  <TableCell>{formatCurrency(item.unit_cost)}</TableCell>
                                  <TableCell className="font-medium text-primary">
                                    {formatCurrency(item.total_cost)}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Empty State - Show when no search has been performed */}
      {!hasSearched && !loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="bg-muted/50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Search Maintenance Records</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Enter a search term above to find maintenance records by plate number, job order, equipment type, or service description.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-sm text-muted-foreground">
                <div className="text-left space-y-2">
                  <p className="font-medium">💡 Search Tips:</p>
                  <p>• Use plate numbers like "03-ET-52858"</p>
                  <p>• Search by job order numbers</p>
                  <p>• Find by equipment type</p>
                </div>
                <div className="text-left space-y-2">
                  <p className="font-medium">🔍 Examples:</p>
                  <p>• "Toyota LC Prado"</p>
                  <p>• "Tire Replacement"</p>
                  <p>• "123" (job order)</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}