import type { Vitals, PatientStatus } from "../types"

export function getVitalStatus(
  vital: keyof Vitals,
  value: number | { systolic: number; diastolic: number },
): "normal" | "warning" | "critical" {
  switch (vital) {
    case "hr":
      if (typeof value === "number") {
        if (value < 50 || value > 110) return "critical"
        if (value < 60 || value > 100) return "warning"
        return "normal"
      }
      break
    case "spo2":
      if (typeof value === "number") {
        if (value < 90) return "critical"
        if (value < 95) return "warning"
        return "normal"
      }
      break
    case "bp":
      if (typeof value === "object") {
        if (value.systolic > 160 || value.diastolic > 100) return "critical"
        if (value.systolic > 140 || value.diastolic > 90) return "warning"
        return "normal"
      }
      break
    case "rr":
      if (typeof value === "number") {
        if (value < 10 || value > 25) return "critical"
        if (value < 12 || value > 20) return "warning"
        return "normal"
      }
      break
    case "temp":
      if (typeof value === "number") {
        if (value < 35 || value > 38.5) return "critical"
        if (value < 36 || value > 37.5) return "warning"
        return "normal"
      }
      break
  }
  return "normal"
}

export function getPatientStatusFromVitals(vitals: Vitals): PatientStatus {
  const statuses = [
    getVitalStatus("hr", vitals.hr),
    getVitalStatus("spo2", vitals.spo2),
    getVitalStatus("bp", vitals.bp),
    getVitalStatus("rr", vitals.rr),
    getVitalStatus("temp", vitals.temp),
  ]

  if (statuses.includes("critical")) return "critical"
  if (statuses.includes("warning")) return "watch"
  return "ok"
}

export function formatVital(vital: keyof Vitals, value: number | { systolic: number; diastolic: number }): string {
  switch (vital) {
    case "hr":
      return `${typeof value === "number" ? Math.round(value) : 0} bpm`
    case "spo2":
      return `${typeof value === "number" ? Math.round(value) : 0}%`
    case "bp":
      if (typeof value === "object") {
        return `${Math.round(value.systolic)}/${Math.round(value.diastolic)}`
      }
      return "0/0"
    case "rr":
      return `${typeof value === "number" ? Math.round(value) : 0} /min`
    case "temp":
      return `${typeof value === "number" ? value.toFixed(1) : "0.0"}°C`
    default:
      return String(value)
  }
}
