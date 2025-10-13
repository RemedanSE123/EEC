"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Wrench, 
  TrendingUp, 
  Shield, 
  Clock, 
  BarChart3, 
  ArrowRight, 
  Truck, 
  Settings, 
  FileText, 
  Zap, 
  Target, 
  Award,
  Building,
  Users,
  CheckCircle,
  Calendar,
  Warehouse,
  ClipboardList,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  HardHat,
  Cog,
  Database,
  AlertTriangle,
  ThumbsUp,
  Download,
  Upload,
  Filter,
  Search,
  Bell,
  MessageSquare,
  HelpCircle,
  ChevronRight,
  Star,
  Play,
  Pause,
  RotateCcw,
  Battery,
  Fuel,
  Gauge,
  Thermometer,
  Vibrate,
  CheckCircle2
}  from "lucide-react"
import { motion } from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
}

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2000 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const end = value
          const increment = end / (duration / 16)
          const timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, duration])

  return <span ref={ref}>{count}+</span>
}

// Animated Progress Component
const AnimatedProgress = ({ value, duration = 1500 }: { value: number; duration?: number }) => {
  const [progress, setProgress] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const end = value
          const increment = end / (duration / 16)
          const timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setProgress(end)
              clearInterval(timer)
            } else {
              setProgress(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, duration])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Equipment Uptime</span>
        <span className="text-muted-foreground">{progress}%</span>
      </div>
      <Progress value={90} className="h-2" />
    </div>
  )
}

// Animated Progress Bar Component for Equipment Status - KEEPING ORIGINAL COLORS
const AnimatedEquipmentProgress = ({ 
  name, 
  operational, 
  total, 
  duration = 1800 
}: { 
  name: string; 
  operational: number; 
  total: number; 
  duration?: number;
}) => {
  const [progress, setProgress] = useState(0)
  const ref = useRef(null)
  const percentage = (operational / total) * 100

  // Determine color based on percentage (keeping original logic)
  const getProgressColor = (percent: number) => {
    if (percent >= 80) return "bg-green-500"
    if (percent >= 60) return "bg-amber-500"
    return "bg-red-500"
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const end = percentage
          const increment = end / (duration / 16)
          const timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setProgress(end)
              clearInterval(timer)
            } else {
              setProgress(start)
            }
          }, 16)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [percentage, duration])

  return (
    <div className="space-y-2" ref={ref}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">
          {operational}/{total}
        </span>
      </div>
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
      <motion.div
  className={`h-full rounded-full bg-gradient-to-r from-cyan-600 to-cyan-400`}
  initial={{ width: 0 }}
  animate={{ width: `${progress}%` }}
  transition={{ duration: duration / 1000, ease: "easeOut" }}
/>

      </div>
    </div>
  )
}

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(false)

  // Set dark mode as default
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center"
              >
                <Image
                  src="/lo.png"
                  alt="EEC Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </motion.div>

              <div className="flex flex-col">
                <span className="text-sm font-bold bg-gradient-to-r from-cyan-600 to-teal-500 bg-clip-text text-transparent">
                   Ethiopian Engineering Corporation - Construction
                </span>
                <span className="text-xs text-muted-foreground font-medium">Internal Management System</span>
              </div>
            </motion.div>

            <nav className="hidden md:flex items-center gap-8">
              {["Features", "Equipment", "Dashboard", "Support"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3"
            >
              <Button variant="outline" size="sm" asChild>
                <Link href="/sign-in">Sign In</Link>
              </Button>
              <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700" asChild>
                <Link href="/sign-up">Sign Up</Link>
              </Button>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-10 lg:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 via-background to-background dark:from-cyan-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div variants={fadeInUp} className="space-y-8">
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-sm font-semibold border border-cyan-200 dark:border-cyan-800"
                >
                  <Shield className="h-4 w-4" />
                  Internal Enterprise Management Platform
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
                >
                  EEC{" "}
                  <span className="bg-gradient-to-r from-cyan-600 to-teal-500 bg-clip-text text-transparent">
                      Maintenance Management System
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl"
                >
                  Empowering <b>Ethiopia Engineering Corporation (EEC)</b> with a unified digital system to efficiently manage
                  <b> inventory</b>, <b>work orders</b>, <b>maintenance</b>, <b>requests</b>, and <b>invoices</b> — promoting
                  transparency and operational excellence across all divisions.
                </motion.p>

                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="gap-2 text-base h-12 px-8 bg-cyan-600 hover:bg-cyan-700" asChild>
                    <Link href="/dashboard">
                      Access System
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2 text-base h-12 px-8">
                    <Play className="h-5 w-5" />
                    View Demo
                  </Button>
                </motion.div>

                {/* Stats */}
                <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-8 pt-8">
                  {[
                    { value: 150, label: "Equipment" },
                    { value: 98, label: "Uptime" },
                    { value: 24, label: "Monitoring" }
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-bold text-foreground">
                        <AnimatedCounter value={stat.value} />
                      </div>
                      <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Content - Dashboard Preview */}
              <motion.div
                variants={scaleIn}
                className="relative"
              >
                <Card className="relative overflow-hidden border-0 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-teal-500/10" />
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Live Equipment Dashboard</CardTitle>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <div className="h-2 w-2 bg-green-500 rounded-full mr-2" />
                        Live
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Animated Progress */}
                    <AnimatedProgress value={98} />

                    {/* Equipment Status with Animated Progress Bars - KEEPING ORIGINAL COLORS */}
                    <div className="space-y-4">
                      <AnimatedEquipmentProgress 
                        name="Excavators" 
                        operational={12} 
                        total={15} 
                        duration={1600}
                      />
                      <AnimatedEquipmentProgress 
                        name="Bulldozers" 
                        operational={8} 
                        total={10} 
                        duration={1800}
                      />
                      <AnimatedEquipmentProgress 
                        name="Loaders" 
                        operational={15} 
                        total={18} 
                        duration={2000}
                      />
                      <AnimatedEquipmentProgress 
                        name="Dump Trucks" 
                        operational={22} 
                        total={25} 
                        duration={2200}
                      />
                    </div>

                    {/* Quick Stats with Animation - KEEPING ORIGINAL COLORS */}
                    <motion.div 
                      className="grid grid-cols-2 gap-4 pt-4"
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                      variants={staggerContainer}
                    >
                      {[
                        { value: "24", label: "Active WO", color: "bg-cyan-50 dark:bg-cyan-900/20", textColor: "text-cyan-600" },
                        { value: "156", label: "Total Assets", color: "bg-green-50 dark:bg-green-900/20", textColor: "text-green-600" }
                      ].map((stat, i) => (
                        <motion.div
                          key={i}
                          variants={fadeInUp}
                          className={`text-center p-3 rounded-lg ${stat.color} hover:scale-105 transition-transform duration-300`}
                        >
                          <motion.div 
                            className={`text-lg font-bold ${stat.textColor}`}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
                          >
                            {stat.value}
                          </motion.div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>

                {/* Floating Animation Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-500 rounded-full opacity-20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute -bottom-2 -left-2 w-6 h-6 bg-teal-500 rounded-full opacity-30"
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>






{/* Detailed Features Section */}
<section className="py-20 lg:py-32 bg-muted/30">
  <div className="container mx-auto px-4 lg:px-8">
    {/* First Feature Row */}
    <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
      <motion.div 
        initial={{ opacity: 0, x: -20 }} 
        whileInView={{ opacity: 1, x: 0 }} 
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-4">
          <ClipboardList className="h-5 w-5" />
          <span className="text-sm font-medium">Work Order Management</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Streamlined Maintenance Workflows
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Optimize your maintenance operations with digital workflows that eliminate paperwork and automate 
          technician assignments. Focus on equipment maintenance while the system handles the administrative tasks.
        </p>
        <ul className="space-y-4">
          {[
            "Digital maintenance request system",
            "Automated technician dispatch",
            "Real-time progress tracking",
            "Mobile-friendly interface for field teams",
          ].map((item, i) => (
            <motion.li 
              key={i} 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-cyan-100 dark:bg-cyan-900/30 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <span className="text-foreground/90">{item}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <Card className="border-0 shadow-xl bg-gradient-to-br from-background to-muted/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Work Order Status</CardTitle>
            <CardDescription>Current maintenance workload overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { status: "In Progress", count: 12, color: "bg-cyan-500", textColor: "text-cyan-600 dark:text-cyan-400" },
              { status: "Pending Review", count: 8, color: "bg-amber-500", textColor: "text-amber-600 dark:text-amber-400" },
              { status: "Completed", count: 45, color: "bg-green-500", textColor: "text-green-600 dark:text-green-400" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border hover:border-cyan-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="font-medium text-foreground">{item.status}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">{item.count}</span>
                  <div className={`text-xs font-medium ${item.textColor}`}>
                    {item.status === "Completed" ? "This month" : "Active"}
                  </div>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>

    {/* Second Feature Row */}
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="order-2 lg:order-1"
      >
        <Card className="border-0 shadow-xl bg-gradient-to-br from-background to-muted/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-foreground">Performance Metrics</CardTitle>
            <CardDescription>Key equipment performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: "Equipment Uptime", value: "98.7%", trend: "+2.3%", color: "text-green-600 dark:text-green-400" },
                { label: "Mean Time To Repair", value: "2.4h", trend: "-15%", color: "text-cyan-600 dark:text-cyan-400" },
                { label: "Maintenance Efficiency", value: "94%", trend: "+8%", color: "text-teal-600 dark:text-teal-400" },
                { label: "Preventive Compliance", value: "92%", trend: "+5%", color: "text-blue-600 dark:text-blue-400" },
                { label: "Cost Per Hour", value: "$45.20", trend: "-12%", color: "text-emerald-600 dark:text-emerald-400" },
                { label: "Work Order Accuracy", value: "99.2%", trend: "+3%", color: "text-indigo-600 dark:text-indigo-400" },
              ].map((metric, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-lg bg-background/50 border border-border text-center hover:border-cyan-300 transition-colors"
                >
                  <div className="text-xs text-muted-foreground mb-2">{metric.label}</div>
                  <div className={`text-lg font-bold mb-1 ${metric.color}`}>{metric.value}</div>
                  <div className="flex items-center justify-center gap-1 text-xs text-green-600 dark:text-green-400">
                    <TrendingUp className="h-3 w-3" />
                    {metric.trend}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="order-1 lg:order-2 space-y-6"
      >
        <div className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-4">
          <BarChart3 className="h-5 w-5" />
          <span className="text-sm font-medium">Advanced Analytics</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Data-Driven Decision Making
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Transform raw equipment data into actionable insights with comprehensive analytics and 
          real-time reporting. Make informed decisions that optimize maintenance schedules and reduce operational costs.
        </p>
        <ul className="space-y-4">
          {[
            "Real-time performance dashboards",
            "Maintenance cost analysis and forecasting",
            "Predictive maintenance insights",
            "Customizable reporting tools",
          ].map((item, i) => (
            <motion.li 
              key={i} 
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-cyan-100 dark:bg-cyan-900/30 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <span className="text-foreground/90">{item}</span>
            </motion.li>
          ))}
        </ul>
        
        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-4 pt-6"
        >
          {[
            { value: "45%", label: "Faster Resolution" },
            { value: "30%", label: "Cost Reduction" },
            { value: "99%", label: "Accuracy Rate" },
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-lg bg-background/50 border border-border">
              <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>

    {/* Third Feature Row - Additional Capabilities */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-20"
    >
    <Card className="border-0 bg-gradient-to-r from-cyan-500/5 via-teal-500/5 to-cyan-500/5 backdrop-blur-sm">
  <CardContent className="p-8">
    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          icon: Database,
          title: "Centralized Equipment Database",
          description: "Single source of truth for all EEC assets with complete maintenance history and specifications.",
          features: ["Asset tracking", "Service history", "Warranty management"]
        },
        {
          icon: Calendar,
          title: "Preventive Maintenance",
          description: "Automated scheduling based on equipment usage, hours, or calendar intervals.",
          features: ["Custom schedules", "Automated alerts", "Condition monitoring"]
        },
        {
          icon: Users,
          title: "Team Collaboration",
          description: "Role-based access control and coordination between technicians, managers, and vendors.",
          features: ["Role permissions", "Team scheduling", "Vendor portal"]
        }
      ].map((capability, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
          className="text-left" // Changed from text-center to text-left
        >
          <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center mb-4">
            <capability.icon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
          </div>
          <h3 className="font-semibold text-foreground mb-3">{capability.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {capability.description}
          </p>
          <ul className="space-y-2">
            {capability.features.map((feature, j) => (
              <li key={j} className="text-xs text-muted-foreground flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-1 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </CardContent>
</Card>
    </motion.div>
  </div>
</section>





      {/* Equipment Overview Section */}
      <section id="equipment" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">EEC Equipment Portfolio</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Manage diverse construction equipment with specialized tracking and maintenance protocols
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl md:text-3xl font-bold">Real-time Equipment Monitoring</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Track equipment status, utilization, and health metrics in real-time across all EEC construction sites. 
                Get instant alerts for maintenance needs and operational issues.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Gauge, label: "Utilization Rate", value: "78%", color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30" },
                  { icon: Fuel, label: "Fuel Efficiency", value: "94%", color: "bg-teal-100 text-teal-600 dark:bg-teal-900/30" },
                  { icon: Battery, label: "Engine Health", value: "92%", color: "bg-green-100 text-green-600 dark:bg-green-900/30" },
                  { icon: Thermometer, label: "Operating Temp", value: "Normal", color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30" }
                ].map((metric, i) => (
                  <Card key={i} className="p-4 text-center border-0 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className={`p-2 rounded-lg ${metric.color} w-12 h-12 mx-auto mb-3 flex items-center justify-center`}>
                      <metric.icon className="h-6 w-6" />
                    </div>
                    <div className="text-lg font-bold text-foreground">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-0 shadow-xl bg-gradient-to-br from-background to-muted/50">
                <CardHeader>
                  <CardTitle>EEC Equipment Categories</CardTitle>
                  <CardDescription>Complete overview of equipment portfolio</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { type: "Earthmoving Equipment", count: 45, icon: Truck, color: "bg-gradient-to-br from-orange-500 to-red-500", description: "Excavators, Bulldozers, Loaders" },
                    { type: "Lifting Equipment", count: 18, icon: HardHat, color: "bg-gradient-to-br from-cyan-500 to-blue-500", description: "Cranes, Hoists, Forklifts" },
                    { type: "Concrete Equipment", count: 22, icon: Cog, color: "bg-gradient-to-br from-gray-500 to-gray-700", description: "Mixers, Pumps, Pavers" },
                    { type: "Transport Vehicles", count: 65, icon: Truck, color: "bg-gradient-to-br from-teal-500 to-green-500", description: "Dump Trucks, Trailers" },
                    { type: "Support Equipment", count: 12, icon: Settings, color: "bg-gradient-to-br from-purple-500 to-pink-500", description: "Generators, Compressors" }
                  ].map((category, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg bg-background/50 border hover:border-cyan-300 transition-all duration-300 group hover:scale-105"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${category.color} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <category.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium">{category.type}</div>
                          <div className="text-sm text-muted-foreground">{category.description}</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 text-sm px-3 py-1">
                        {category.count} units
                      </Badge>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

   

      {/* Dashboard Preview Section */}
      <section id="dashboard" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">EEC Management Dashboard</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time insights and control over EEC's entire equipment fleet
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border-0 rounded-3xl p-8 shadow-2xl bg-gradient-to-br from-background to-muted/50 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-teal-500/5" />
            
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-8 relative z-10">
              {[
                { label: "Total Equipment", value: 156, change: "+5%", icon: Truck, color: "cyan" },
                { label: "Operational", value: 142, change: "+2%", icon: CheckCircle, color: "green" },
                { label: "Under Maintenance", value: 14, change: "-3%", icon: Wrench, color: "orange" },
                { label: "Fleet Availability", value: 91, change: "+1%", icon: Target, color: "teal" }
              ].map((stat, i) => (
                <Card key={i} className="p-6 border-0 bg-background/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">
                        <AnimatedCounter value={stat.value} duration={1500} />
                        {stat.label.includes("Availability") && "%"}
                      </p>
                      <p className={`text-xs ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8 relative z-10">
              <Card className="border-0 bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Maintenance Alerts</CardTitle>
                  <CardDescription>Recent equipment requiring attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { equipment: "Excavator EEC-EX-001", issue: "Engine oil change due", priority: "High", time: "2 hours ago" },
                      { equipment: "Bulldozer EEC-BD-015", issue: "Hydraulic leak detected", priority: "Critical", time: "1 hour ago" },
                      { equipment: "Loader EEC-LD-023", issue: "Tire replacement needed", priority: "Medium", time: "4 hours ago" },
                      { equipment: "Crane EEC-CR-008", issue: "Scheduled inspection", priority: "Low", time: "6 hours ago" }
                    ].map((alert, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-3 border rounded-lg hover:border-cyan-300 transition-colors bg-background/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${
                            alert.priority === 'Critical' ? 'bg-red-100 text-red-600' :
                            alert.priority === 'High' ? 'bg-orange-100 text-orange-600' :
                            alert.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                            'bg-cyan-100 text-cyan-600'
                          }`}>
                            <AlertTriangle className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="font-medium">{alert.equipment}</p>
                            <p className="text-sm text-muted-foreground">{alert.issue}</p>
                          </div>
                        </div>
                        <Badge variant={
                          alert.priority === 'Critical' ? 'destructive' :
                          alert.priority === 'High' ? 'default' :
                          'secondary'
                        }>
                          {alert.priority}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Recent EEC Activity</CardTitle>
                  <CardDescription>Latest equipment operations and maintenance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Work order completed", equipment: "EEC-EX-012", user: "Tech. Alemayehu", time: "10 min ago", type: "success" },
                      { action: "Maintenance scheduled", equipment: "EEC-BD-008", user: "Manager Sofia", time: "25 min ago", type: "info" },
                      { action: "Fuel consumption report", equipment: "EEC-TR-045", user: "System", time: "1 hour ago", type: "warning" },
                      { action: "New equipment added", equipment: "EEC-CR-009", user: "Admin Michael", time: "2 hours ago", type: "success" }
                    ].map((activity, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:border-cyan-300 transition-colors bg-background/50"
                      >
                        <div className={`p-2 rounded-full ${
                          activity.type === 'success' ? 'bg-green-100 text-green-600' :
                          activity.type === 'info' ? 'bg-cyan-100 text-cyan-600' :
                          'bg-yellow-100 text-yellow-600'
                        }`}>
                          {activity.type === 'success' ? <CheckCircle className="h-4 w-4" /> :
                           activity.type === 'info' ? <Bell className="h-4 w-4" /> :
                           <AlertTriangle className="h-4 w-4" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-sm text-muted-foreground">{activity.equipment} • {activity.user}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>



      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <Card className="border-0 bg-gradient-to-r from-cyan-500/10 via-teal-500/10 to-cyan-500/10 backdrop-blur-sm">
          <CardContent className="p-8">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent"
            >
              EEC Management System
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground mb-6 max-w-2xl mx-auto"
            >
              Ethiopia Engineering Corporation (EEC) with a unified digital system to efficiently manage Inventory, Work Orders, Maintenance and Requests.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 px-8 gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Download Brochure
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

    {/* Footer */}
<footer className="bg-black py-12">
  <div className="container mx-auto px-4 lg:px-8 text-white">
    <div className="grid md:grid-cols-4 gap-8 mb-8">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
         <div className="relative">
  <Image
    src="/lo.png"
    alt="EEC Logo"
    width={40}
    height={40}
    className="object-contain" // ensures the logo fills the space correctly
  />
</div>

          <div>
            <div className="font-bold text-white">EEC Equipment Manager</div>
            <div className="text-sm text-gray-400">Internal System</div>
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Enterprise equipment management platform designed specifically for EEC construction operations.
        </p>
      </div>

      {[
        {
          title: "System",
          links: ["Dashboard", "Equipment", "Work Orders", "Reports", "Inventory"]
        },
        {
          title: "Support",
          links: ["IT Help Desk", "User Manual", "Training", "System Status", "Contact"]
        },
        {
          title: "Company",
          links: ["About EEC", "Departments", "Policies", "Careers", "Contact"]
        }
      ].map((section, i) => (
        <div key={i} className="space-y-4">
          <h4 className="font-semibold text-white">{section.title}</h4>
          <ul className="space-y-2">
            {section.links.map((link, j) => (
              <li key={j}>
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm text-gray-400">
        © 2025 EEC Equipment Management System. Internal use only.
      </p>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
          Privacy Policy
        </Button>
        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
          Terms of Service
        </Button>
      </div>
    </div>
  </div>
</footer>

    </div>
  )
}