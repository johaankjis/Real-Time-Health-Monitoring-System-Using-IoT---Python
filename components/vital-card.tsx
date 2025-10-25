import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { getVitalStatus } from "@/lib/utils/vitals"
import { Activity, Heart, Droplet, Wind, Thermometer } from "lucide-react"

interface VitalCardProps {
  type: "hr" | "spo2" | "bp" | "rr" | "temp"
  value: number | { systolic: number; diastolic: number }
  label: string
  unit: string
  className?: string
}

export function VitalCard({ type, value, label, unit, className }: VitalCardProps) {
  const status = getVitalStatus(type, value)

  const getIcon = () => {
    switch (type) {
      case "hr":
        return <Heart className="h-5 w-5" />
      case "spo2":
        return <Activity className="h-5 w-5" />
      case "bp":
        return <Droplet className="h-5 w-5" />
      case "rr":
        return <Wind className="h-5 w-5" />
      case "temp":
        return <Thermometer className="h-5 w-5" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "normal":
        return "text-success"
      case "warning":
        return "text-warning"
      case "critical":
        return "text-critical"
    }
  }

  const formatValue = () => {
    if (typeof value === "object") {
      return `${Math.round(value.systolic)}/${Math.round(value.diastolic)}`
    }
    return type === "temp" ? value.toFixed(1) : Math.round(value)
  }

  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            {getIcon()}
            <span>{label}</span>
          </div>
          <div className={cn("text-2xl font-bold", getStatusColor())}>
            {formatValue()}
            <span className="text-sm font-normal ml-1 text-muted-foreground">{unit}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
