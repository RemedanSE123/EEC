import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Wrench,
  Users,
  Car,
  ClipboardList,
  Package,
  Receipt,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Clock,
  Shield,
  Star,
  Zap,
  TrendingUp,
  Award,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Ethiopian Engineering Corporation"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <div>
              <h1 className="text-lg font-semibold text-foreground">Ethiopian Engineering Corporation</h1>
              <p className="text-xs text-muted-foreground">Garage Management System</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </Link>
            <Link
              href="#testimonials"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Testimonials
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/sign-in">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/sign-up">Sign Up</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>Trusted by 500+ Garages Worldwide</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-balance mb-6 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              The complete platform to manage your garage.
            </h2>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
              Stop configuring and start innovating. Efficiently manage customers, vehicles, jobs, inventory, and
              billing with our comprehensive garage management solution built for the modern automotive industry.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="text-base shadow-lg shadow-primary/25">
                <Link href="/sign-up">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <Link href="/dashboard">View Demo Dashboard</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">No credit card required • 14-day free trial</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="py-12 px-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">50%</div>
              <div className="text-muted-foreground text-sm">Faster Job Processing</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">99%</div>
              <div className="text-muted-foreground text-sm">Inventory Accuracy</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">3x</div>
              <div className="text-muted-foreground text-sm">Faster Billing</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">24/7</div>
              <div className="text-muted-foreground text-sm">System Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Wrench className="h-4 w-4" />
            <span>Comprehensive Features</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Everything you need to run your garage.</h3>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Comprehensive tools designed for automotive service professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Customer Management */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Customer Management</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Complete customer profiles with contact details, service history, and multiple vehicle tracking.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Add and edit customer information</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Search by name, phone, or email</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>View complete service history</span>
              </li>
            </ul>
          </div>

          {/* Vehicle Management */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Car className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Vehicle Management</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Track vehicle details, mileage, and complete service records for every car in your system.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Record make, model, year, VIN</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Track mileage and service history</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Search by license plate or VIN</span>
              </li>
            </ul>
          </div>

          {/* Job Management */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <ClipboardList className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Job/Work Orders</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Create and manage work orders with real-time status tracking and mechanic assignments.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Track job status in real-time</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Assign mechanics to jobs</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Add services and labor details</span>
              </li>
            </ul>
          </div>

          {/* Inventory Management */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Inventory Management</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Smart inventory tracking with automatic deductions and low-stock alerts.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Track part quantities and locations</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Low-stock alerts and reordering</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Auto-deduct parts from inventory</span>
              </li>
            </ul>
          </div>

          {/* Billing & Invoicing */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Receipt className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Billing & Invoicing</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Generate professional invoices with automatic calculations and payment tracking.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Auto-generate invoices from jobs</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Calculate parts, labor, and taxes</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Print or email invoices</span>
              </li>
            </ul>
          </div>

          {/* Analytics */}
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Analytics & Reports</h4>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Gain insights into your business with comprehensive analytics and reporting tools.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Revenue and profit tracking</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Job completion metrics</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Inventory turnover reports</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="bg-card border-y border-border">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">Efficiency</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Faster operations. More innovation.</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                The platform for rapid progress. Let your team focus on serving customers instead of managing paperwork
                with automated workflows, real-time tracking, and integrated systems.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Save Time</h5>
                    <p className="text-sm text-muted-foreground">
                      Reduce administrative work by 50% with automated processes
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Increase Accuracy</h5>
                    <p className="text-sm text-muted-foreground">
                      Eliminate errors with digital records and automated calculations
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Grow Revenue</h5>
                    <p className="text-sm text-muted-foreground">Serve more customers with streamlined operations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-secondary border border-border rounded-lg p-8 space-y-4 shadow-xl">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <span className="text-sm">Jobs Completed Today</span>
                  <span className="text-2xl font-bold text-primary">24</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <span className="text-sm">Active Work Orders</span>
                  <span className="text-2xl font-bold text-primary">12</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <span className="text-sm">Revenue This Month</span>
                  <span className="text-2xl font-bold text-primary">$45,230</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <span className="text-sm">Customer Satisfaction</span>
                  <span className="text-2xl font-bold text-primary">98%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Award className="h-4 w-4" />
            <span>Testimonials</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Trusted by garage owners worldwide.</h3>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            See what our customers have to say about transforming their operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card border border-border rounded-lg p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "This system has completely transformed how we manage our garage. We've reduced paperwork by 80% and can
              now serve twice as many customers."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-semibold">AM</span>
              </div>
              <div>
                <div className="font-semibold">Ahmed Mohammed</div>
                <div className="text-sm text-muted-foreground">Owner, Addis Auto Service</div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "The inventory management alone has saved us thousands. We always know what parts we have and when to
              reorder. Absolutely essential for any modern garage."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-semibold">ST</span>
              </div>
              <div>
                <div className="font-semibold">Sarah Tesfaye</div>
                <div className="text-sm text-muted-foreground">Manager, Bole Motors</div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "Customer satisfaction has gone through the roof. They love getting digital invoices and being able to
              track their vehicle's service history. Game changer!"
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-semibold">DG</span>
              </div>
              <div>
                <div className="font-semibold">Daniel Girma</div>
                <div className="text-sm text-muted-foreground">Owner, Merkato Garage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-card border-y border-border">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Receipt className="h-4 w-4" />
              <span>Pricing</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Simple, transparent pricing.</h3>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Choose the plan that's right for your garage. All plans include 14-day free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-background border border-border rounded-lg p-8">
              <h4 className="text-2xl font-bold mb-2">Starter</h4>
              <p className="text-muted-foreground mb-6">Perfect for small garages</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Button className="w-full mb-6 bg-transparent" variant="outline" asChild>
                <Link href="/sign-up">Start Free Trial</Link>
              </Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Up to 50 customers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">100 vehicles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Basic inventory management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Invoice generation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Email support</span>
                </li>
              </ul>
            </div>

            {/* Professional Plan */}
            <div className="bg-primary text-primary-foreground border-2 border-primary rounded-lg p-8 relative shadow-xl shadow-primary/25">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h4 className="text-2xl font-bold mb-2">Professional</h4>
              <p className="text-primary-foreground/80 mb-6">For growing businesses</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$99</span>
                <span className="text-primary-foreground/80">/month</span>
              </div>
              <Button className="w-full mb-6 bg-background text-foreground hover:bg-background/90" asChild>
                <Link href="/sign-up">Start Free Trial</Link>
              </Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited customers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited vehicles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Advanced inventory with alerts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">PDF invoice generation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Analytics & reports</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Priority support</span>
                </li>
              </ul>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-background border border-border rounded-lg p-8">
              <h4 className="text-2xl font-bold mb-2">Enterprise</h4>
              <p className="text-muted-foreground mb-6">For large operations</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$199</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Button className="w-full mb-6 bg-transparent" variant="outline" asChild>
                <Link href="/sign-up">Start Free Trial</Link>
              </Button>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Everything in Professional</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Multi-location support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Custom integrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Advanced analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">24/7 phone support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 rounded-2xl p-12 md:p-16">
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Ready to transform your garage operations?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Join 500+ leading automotive service providers using our comprehensive management system.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="text-base shadow-lg shadow-primary/25">
              <Link href="/sign-up">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
              <Link href="/sign-in">Sign In to Dashboard</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="Ethiopian Engineering Corporation"
                  width={32}
                  height={32}
                  className="h-8 w-auto"
                />
                <span className="font-semibold">EEC</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional garage management solutions for the modern automotive industry.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Product</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#benefits" className="hover:text-foreground transition-colors">
                    Benefits
                  </Link>
                </li>
                <li>
                  <Link href="#testimonials" className="hover:text-foreground transition-colors">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Ethiopian Engineering Corporation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
