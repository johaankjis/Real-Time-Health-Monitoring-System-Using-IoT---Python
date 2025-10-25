import type { Patient, Alert, VitalTrend, AuditLog, User } from "./types"

export const mockUser: User = {
  id: "user-1",
  name: "Dr. Sarah Chen",
  email: "sarah.chen@hospital.com",
  role: "clinician",
}

export const mockPatients: Patient[] = [
  {
    id: "p-001",
    mrn: "MRN-2024-001",
    name: "John Anderson",
    age: 68,
    gender: "M",
    unit: "ICU",
    room: "301-A",
    status: "ok",
    vitals: {
      hr: 72,
      spo2: 98,
      bp: { systolic: 120, diastolic: 80 },
      rr: 16,
      temp: 36.8,
    },
    deviceStatus: "online",
    lastUpdate: new Date(),
    assignedTo: "Dr. Sarah Chen",
  },
  {
    id: "p-002",
    mrn: "MRN-2024-002",
    name: "Maria Rodriguez",
    age: 54,
    gender: "F",
    unit: "ICU",
    room: "302-B",
    status: "watch",
    vitals: {
      hr: 95,
      spo2: 94,
      bp: { systolic: 145, diastolic: 92 },
      rr: 22,
      temp: 37.4,
    },
    deviceStatus: "online",
    lastUpdate: new Date(),
    assignedTo: "Dr. Sarah Chen",
  },
  {
    id: "p-003",
    mrn: "MRN-2024-003",
    name: "Robert Kim",
    age: 72,
    gender: "M",
    unit: "ICU",
    room: "303-A",
    status: "critical",
    vitals: {
      hr: 118,
      spo2: 88,
      bp: { systolic: 165, diastolic: 105 },
      rr: 28,
      temp: 38.2,
    },
    deviceStatus: "online",
    lastUpdate: new Date(),
    assignedTo: "Dr. Sarah Chen",
  },
  {
    id: "p-004",
    mrn: "MRN-2024-004",
    name: "Emily Thompson",
    age: 45,
    gender: "F",
    unit: "Cardiology",
    room: "205-C",
    status: "ok",
    vitals: {
      hr: 68,
      spo2: 99,
      bp: { systolic: 118, diastolic: 78 },
      rr: 14,
      temp: 36.6,
    },
    deviceStatus: "online",
    lastUpdate: new Date(),
    assignedTo: "Dr. Michael Lee",
  },
  {
    id: "p-005",
    mrn: "MRN-2024-005",
    name: "David Martinez",
    age: 61,
    gender: "M",
    unit: "Cardiology",
    room: "206-A",
    status: "watch",
    vitals: {
      hr: 88,
      spo2: 95,
      bp: { systolic: 138, diastolic: 88 },
      rr: 18,
      temp: 37.1,
    },
    deviceStatus: "degraded",
    lastUpdate: new Date(Date.now() - 120000), // 2 minutes ago
    assignedTo: "Dr. Michael Lee",
  },
  {
    id: "p-006",
    mrn: "MRN-2024-006",
    name: "Lisa Wang",
    age: 38,
    gender: "F",
    unit: "General",
    room: "410-B",
    status: "ok",
    vitals: {
      hr: 75,
      spo2: 97,
      bp: { systolic: 122, diastolic: 82 },
      rr: 15,
      temp: 36.9,
    },
    deviceStatus: "online",
    lastUpdate: new Date(),
    assignedTo: "Nurse Johnson",
  },
]

export const mockAlerts: Alert[] = [
  {
    id: "a-001",
    patientId: "p-003",
    patientName: "Robert Kim",
    kind: "threshold",
    severity: "critical",
    message: "SpO2 below critical threshold (88%)",
    timestamp: new Date(Date.now() - 30000),
    status: "new",
  },
  {
    id: "a-002",
    patientId: "p-003",
    patientName: "Robert Kim",
    kind: "threshold",
    severity: "high",
    message: "Heart rate elevated (118 bpm)",
    timestamp: new Date(Date.now() - 45000),
    status: "new",
  },
  {
    id: "a-003",
    patientId: "p-002",
    patientName: "Maria Rodriguez",
    kind: "ml",
    severity: "medium",
    message: "Anomaly detected in vital trends",
    timestamp: new Date(Date.now() - 120000),
    status: "acknowledged",
    acknowledgedBy: "Dr. Sarah Chen",
    acknowledgedAt: new Date(Date.now() - 60000),
    note: "Monitoring closely, patient stable",
  },
  {
    id: "a-004",
    patientId: "p-005",
    patientName: "David Martinez",
    kind: "threshold",
    severity: "low",
    message: "Device connectivity degraded",
    timestamp: new Date(Date.now() - 180000),
    status: "new",
  },
]

// Generate mock trend data for the last 24 hours
export function generateMockTrends(patientId: string): VitalTrend[] {
  const trends: VitalTrend[] = []
  const now = Date.now()
  const patient = mockPatients.find((p) => p.id === patientId)

  if (!patient) return trends

  // Generate data points every 5 minutes for 24 hours
  for (let i = 288; i >= 0; i--) {
    const timestamp = new Date(now - i * 5 * 60 * 1000)

    // Add some variation to make it realistic
    const variation = Math.sin(i / 10) * 5

    trends.push({
      timestamp,
      hr: patient.vitals.hr + variation + (Math.random() - 0.5) * 10,
      spo2: Math.min(100, patient.vitals.spo2 + (Math.random() - 0.5) * 3),
      systolic: patient.vitals.bp.systolic + variation + (Math.random() - 0.5) * 15,
      diastolic: patient.vitals.bp.diastolic + variation * 0.5 + (Math.random() - 0.5) * 8,
      rr: patient.vitals.rr + (Math.random() - 0.5) * 4,
      temp: patient.vitals.temp + (Math.random() - 0.5) * 0.5,
    })
  }

  return trends
}

export const mockAuditLogs: AuditLog[] = [
  {
    id: "audit-001",
    userId: "user-1",
    userName: "Dr. Sarah Chen",
    action: "Viewed patient details",
    timestamp: new Date(Date.now() - 300000),
    details: "Patient: Robert Kim (MRN-2024-003)",
  },
  {
    id: "audit-002",
    userId: "user-1",
    userName: "Dr. Sarah Chen",
    action: "Acknowledged alert",
    timestamp: new Date(Date.now() - 60000),
    details: "Alert: Anomaly detected - Maria Rodriguez",
  },
  {
    id: "audit-003",
    userId: "user-1",
    userName: "Dr. Sarah Chen",
    action: "Accessed dashboard",
    timestamp: new Date(),
    details: "Unit: ICU",
  },
]
