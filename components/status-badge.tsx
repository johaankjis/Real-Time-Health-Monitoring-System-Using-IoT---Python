import { cn } from "@/lib/utils"
import type { PatientStatus, AlertSeverity, DeviceStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: PatientStatus | AlertSeverity | DeviceStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case "ok":
      case "online":
        return "bg-success/10 text-success border-success/20"
      case "watch":
      case "medium":
      case "degraded":
        return "bg-warning/10 text-warning border-warning/20"
      case "critical":
      case "high":
        return "bg-critical/10 text-critical border-critical/20"
      case "low":
      case "offline":
        return "bg-muted text-muted-foreground border-border"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getStatusLabel = () => {
    switch (status) {
      case "ok":
        return "OK"
      case "watch":
        return "Watch"
      case "critical":
        return "Critical"
      case "low":
        return "Low"
      case "medium":
        return "Medium"
      case "high":
        return "High"
      case "online":
        return "Online"
      case "degraded":
        return "Degraded"
      case "offline":
        return "Offline"
      default:
        return status
    }
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        getStatusStyles(),
        className,
      )}
    >
      {getStatusLabel()}
    </span>
  )
}
