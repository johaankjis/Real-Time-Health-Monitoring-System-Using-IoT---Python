"use client"

import { useState, useEffect } from "react"
import { mockAlerts, mockUser } from "@/lib/mock-data"
import type { Alert } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/status-badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Bell, Search, CheckCircle, Clock, AlertTriangle, Activity } from "lucide-react"
import Link from "next/link"

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [acknowledgeNote, setAcknowledgeNote] = useState("")

  // Simulate new alerts coming in
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly generate a new alert (10% chance every 10 seconds)
      if (Math.random() < 0.1) {
        const newAlert: Alert = {
          id: `a-${Date.now()}`,
          patientId: "p-001",
          patientName: "John Anderson",
          kind: Math.random() > 0.5 ? "threshold" : "ml",
          severity: Math.random() > 0.7 ? "critical" : Math.random() > 0.4 ? "high" : "medium",
          message: "Vital sign anomaly detected",
          timestamp: new Date(),
          status: "new",
        }
        setAlerts((prev) => [newAlert, ...prev])
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const handleAcknowledge = (alert: Alert) => {
    setSelectedAlert(alert)
    setAcknowledgeNote("")
  }

  const confirmAcknowledge = () => {
    if (!selectedAlert) return

    setAlerts((prev) =>
      prev.map((a) =>
        a.id === selectedAlert.id
          ? {
              ...a,
              status: "acknowledged",
              acknowledgedBy: mockUser.name,
              acknowledgedAt: new Date(),
              note: acknowledgeNote || undefined,
            }
          : a,
      ),
    )
    setSelectedAlert(null)
    setAcknowledgeNote("")
  }

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSeverity = selectedSeverity === "all" || alert.severity === selectedSeverity
    const matchesStatus = selectedStatus === "all" || alert.status === selectedStatus
    return matchesSearch && matchesSeverity && matchesStatus
  })

  const newAlertsCount = alerts.filter((a) => a.status === "new").length
  const criticalCount = alerts.filter((a) => a.severity === "critical" && a.status === "new").length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Bell className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">Alert Management</h1>
                <p className="text-sm text-muted-foreground">Monitor and respond to patient alerts</p>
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
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alerts.length}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{newAlertsCount}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-critical" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-critical">{criticalCount}</div>
              <p className="text-xs text-muted-foreground">Immediate action needed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Acknowledged</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                {alerts.filter((a) => a.status === "acknowledged").length}
              </div>
              <p className="text-xs text-muted-foreground">Reviewed by staff</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient or message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            >
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="acknowledged">Acknowledged</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <Card
              key={alert.id}
              className={`hover:shadow-md transition-shadow ${
                alert.status === "new" && alert.severity === "critical" ? "border-critical" : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      alert.severity === "critical"
                        ? "bg-critical/10 text-critical"
                        : alert.severity === "high"
                          ? "bg-warning/10 text-warning"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <AlertTriangle className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Link
                            href={`/patient/${alert.patientId}`}
                            className="font-semibold hover:text-primary transition-colors"
                          >
                            {alert.patientName}
                          </Link>
                          <StatusBadge status={alert.severity} />
                          <Badge variant={alert.kind === "ml" ? "default" : "outline"}>
                            {alert.kind === "ml" ? "ML Detected" : "Threshold"}
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground mb-1">{alert.message}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {alert.timestamp.toLocaleString()}
                          </span>
                          {alert.status === "acknowledged" && alert.acknowledgedBy && (
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-success" />
                              Acknowledged by {alert.acknowledgedBy}
                            </span>
                          )}
                        </div>
                        {alert.note && (
                          <div className="mt-2 p-2 bg-muted rounded text-xs">
                            <span className="font-medium">Note:</span> {alert.note}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {alert.status === "new" && (
                          <Button size="sm" onClick={() => handleAcknowledge(alert)}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Acknowledge
                          </Button>
                        )}
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/patient/${alert.patientId}`}>View Patient</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No alerts found matching your filters.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Acknowledge Dialog */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Acknowledge Alert</DialogTitle>
            <DialogDescription>
              Confirm that you have reviewed this alert for {selectedAlert?.patientName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Alert Message:</p>
              <p className="text-sm text-muted-foreground">{selectedAlert?.message}</p>
            </div>
            <div className="space-y-2">
              <label htmlFor="note" className="text-sm font-medium">
                Add Note (Optional)
              </label>
              <Textarea
                id="note"
                placeholder="Enter any observations or actions taken..."
                value={acknowledgeNote}
                onChange={(e) => setAcknowledgeNote(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedAlert(null)}>
              Cancel
            </Button>
            <Button onClick={confirmAcknowledge}>Confirm Acknowledgement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
