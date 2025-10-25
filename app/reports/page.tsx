"use client"

import { useState, useEffect } from "react"
import { mockAuditLogs, mockAlerts, mockPatients, mockUser } from "@/lib/mock-data"
import type { AuditLog } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Download, Calendar, User, Activity, Clock, Filter } from "lucide-react"
import Link from "next/link"

export default function ReportsPage() {
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(mockAuditLogs)
  const [searchQuery, setSearchQuery] = useState("")
  const [dateRange, setDateRange] = useState<"today" | "week" | "month">("today")

  // Simulate new audit logs
  useEffect(() => {
    const interval = setInterval(() => {
      const actions = [
        "Viewed patient details",
        "Acknowledged alert",
        "Added clinical note",
        "Updated patient status",
        "Accessed dashboard",
      ]
      const randomAction = actions[Math.floor(Math.random() * actions.length)]

      const newLog: AuditLog = {
        id: `audit-${Date.now()}`,
        userId: mockUser.id,
        userName: mockUser.name,
        action: randomAction,
        timestamp: new Date(),
        details: `Action performed at ${new Date().toLocaleTimeString()}`,
      }

      setAuditLogs((prev) => [newLog, ...prev.slice(0, 49)]) // Keep last 50 logs
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const getFilteredLogs = () => {
    const now = Date.now()
    const ranges = {
      today: 24 * 60 * 60 * 1000,
      week: 7 * 24 * 60 * 60 * 1000,
      month: 30 * 24 * 60 * 60 * 1000,
    }
    const cutoff = now - ranges[dateRange]

    return auditLogs.filter((log) => {
      const matchesSearch =
        log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.details?.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesDate = log.timestamp.getTime() >= cutoff
      return matchesSearch && matchesDate
    })
  }

  const filteredLogs = getFilteredLogs()

  // Calculate statistics
  const totalAlerts = mockAlerts.length
  const acknowledgedAlerts = mockAlerts.filter((a) => a.status === "acknowledged").length
  const criticalAlerts = mockAlerts.filter((a) => a.severity === "critical").length
  const avgResponseTime = "4.2 min" // Mock data

  const exportReport = (type: "pdf" | "csv") => {
    // Mock export functionality
    console.log(`[v0] Exporting ${type.toUpperCase()} report...`)
    alert(`Report export (${type.toUpperCase()}) would be generated here in production`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">Reports & Audit Logs</h1>
                <p className="text-sm text-muted-foreground">System activity and compliance tracking</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Activity className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="alerts">Alert History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockPatients.length}</div>
                  <p className="text-xs text-muted-foreground">Currently monitored</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalAlerts}</div>
                  <p className="text-xs text-muted-foreground">{acknowledgedAlerts} acknowledged</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
                  <Activity className="h-4 w-4 text-critical" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-critical">{criticalAlerts}</div>
                  <p className="text-xs text-muted-foreground">Requiring immediate action</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{avgResponseTime}</div>
                  <p className="text-xs text-muted-foreground">For critical alerts</p>
                </CardContent>
              </Card>
            </div>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle>Export Reports</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h3 className="font-medium">Patient Summary Report</h3>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive overview of all patients, their vitals, and current status
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => exportReport("pdf")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => exportReport("csv")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Alert History Report</h3>
                    <p className="text-sm text-muted-foreground">
                      Complete log of all alerts, acknowledgements, and response times
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => exportReport("pdf")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => exportReport("csv")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Audit Log Report</h3>
                    <p className="text-sm text-muted-foreground">
                      Detailed audit trail of all system access and user actions
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => exportReport("pdf")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => exportReport("csv")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Compliance Report</h3>
                    <p className="text-sm text-muted-foreground">
                      HIPAA-compliant report for regulatory requirements and audits
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => exportReport("pdf")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => exportReport("csv")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm">Patient views today</span>
                    <span className="font-semibold">
                      {auditLogs.filter((l) => l.action.includes("Viewed patient")).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm">Alerts acknowledged today</span>
                    <span className="font-semibold">
                      {auditLogs.filter((l) => l.action.includes("Acknowledged alert")).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm">Clinical notes added today</span>
                    <span className="font-semibold">
                      {auditLogs.filter((l) => l.action.includes("Added clinical note")).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm">Dashboard accesses today</span>
                    <span className="font-semibold">
                      {auditLogs.filter((l) => l.action.includes("Accessed dashboard")).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search audit logs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={dateRange === "today" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDateRange("today")}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Today
                </Button>
                <Button
                  variant={dateRange === "week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDateRange("week")}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Week
                </Button>
                <Button
                  variant={dateRange === "month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDateRange("month")}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Month
                </Button>
              </div>
            </div>

            {/* Audit Log List */}
            <Card>
              <CardHeader>
                <CardTitle>Audit Trail ({filteredLogs.length} entries)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredLogs.map((log) => (
                    <div key={log.id} className="flex items-start gap-4 py-3 border-b last:border-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{log.userName}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-sm text-foreground">{log.action}</span>
                        </div>
                        {log.details && <p className="text-xs text-muted-foreground">{log.details}</p>}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                        <Clock className="h-3 w-3" />
                        {log.timestamp.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
                {filteredLogs.length === 0 && (
                  <div className="py-12 text-center">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No audit logs found matching your filters.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alert History Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Alert History ({mockAlerts.length} total alerts)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-4 py-3 border-b last:border-0">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          alert.severity === "critical"
                            ? "bg-critical/10 text-critical"
                            : alert.severity === "high"
                              ? "bg-warning/10 text-warning"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Activity className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Link
                            href={`/patient/${alert.patientId}`}
                            className="font-medium text-sm hover:text-primary transition-colors"
                          >
                            {alert.patientName}
                          </Link>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span
                            className={`text-xs font-semibold ${
                              alert.severity === "critical"
                                ? "text-critical"
                                : alert.severity === "high"
                                  ? "text-warning"
                                  : "text-muted-foreground"
                            }`}
                          >
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-foreground mb-1">{alert.message}</p>
                        {alert.status === "acknowledged" && alert.acknowledgedBy && (
                          <p className="text-xs text-success">
                            Acknowledged by {alert.acknowledgedBy} at {alert.acknowledgedAt?.toLocaleString()}
                          </p>
                        )}
                        {alert.note && <p className="text-xs text-muted-foreground mt-1">Note: {alert.note}</p>}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                        <Clock className="h-3 w-3" />
                        {alert.timestamp.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
