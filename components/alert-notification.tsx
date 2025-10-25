"use client"

import { useEffect, useState } from "react"
import { Bell, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import type { Alert } from "@/lib/types"
import Link from "next/link"

interface AlertNotificationProps {
  alerts: Alert[]
  onDismiss?: (alertId: string) => void
}

export function AlertNotification({ alerts, onDismiss }: AlertNotificationProps) {
  const [visibleAlerts, setVisibleAlerts] = useState<Alert[]>([])

  useEffect(() => {
    // Show only new critical/high alerts
    const newCriticalAlerts = alerts.filter(
      (a) => a.status === "new" && (a.severity === "critical" || a.severity === "high"),
    )
    setVisibleAlerts(newCriticalAlerts.slice(0, 3)) // Show max 3 at a time
  }, [alerts])

  const handleDismiss = (alertId: string) => {
    setVisibleAlerts((prev) => prev.filter((a) => a.id !== alertId))
    onDismiss?.(alertId)
  }

  if (visibleAlerts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-md">
      {visibleAlerts.map((alert) => (
        <Card
          key={alert.id}
          className={`p-4 shadow-lg animate-in slide-in-from-right ${
            alert.severity === "critical" ? "border-critical bg-critical/5" : "border-warning bg-warning/5"
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                alert.severity === "critical"
                  ? "bg-critical text-critical-foreground"
                  : "bg-warning text-warning-foreground"
              }`}
            >
              <Bell className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">{alert.patientName}</span>
                <StatusBadge status={alert.severity} />
              </div>
              <p className="text-sm text-foreground mb-2">{alert.message}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" asChild className="h-7 text-xs bg-transparent">
                  <Link href={`/patient/${alert.patientId}`}>View Patient</Link>
                </Button>
                <Button size="sm" variant="outline" asChild className="h-7 text-xs bg-transparent">
                  <Link href="/alerts">View All Alerts</Link>
                </Button>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => handleDismiss(alert.id)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
