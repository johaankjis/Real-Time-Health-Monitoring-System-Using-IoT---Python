export type PatientStatus = "ok" | "watch" | "critical"
export type DeviceStatus = "online" | "degraded" | "offline"
export type AlertSeverity = "low" | "medium" | "high" | "critical"
export type AlertKind = "threshold" | "ml"
export type UserRole = "clinician" | "nurse" | "supervisor"

export interface Vitals {
  hr: number // Heart Rate
  spo2: number // Oxygen Saturation
  bp: { systolic: number; diastolic: number } // Blood Pressure
  rr: number // Respiratory Rate
  temp: number // Temperature (Celsius)
}

export interface Patient {
  id: string
  mrn: string // Medical Record Number
  name: string
  age: number
  gender: "M" | "F" | "Other"
  unit: string
  room: string
  status: PatientStatus
  vitals: Vitals
  deviceStatus: DeviceStatus
  lastUpdate: Date
  assignedTo?: string
}

export interface Alert {
  id: string
  patientId: string
  patientName: string
  kind: AlertKind
  severity: AlertSeverity
  message: string
  timestamp: Date
  status: "new" | "acknowledged" | "resolved"
  acknowledgedBy?: string
  acknowledgedAt?: Date
  note?: string
}

export interface VitalTrend {
  timestamp: Date
  hr: number
  spo2: number
  systolic: number
  diastolic: number
  rr: number
  temp: number
}

export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  timestamp: Date
  details?: string
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
}
