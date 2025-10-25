"use client"

import { useState, useEffect } from "react"
import { mockPatients, mockAlerts, mockUser } from "@/lib/mock-data"
import type { Patient, Alert } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/status-badge"
import { VitalCard } from "@/components/vital-card"
import { AlertNotification } from "@/components/alert-notification"
import { Activity, Bell, Search, User, Clock, AlertTriangle, Wifi, WifiOff } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUnit, setSelectedUnit] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPatients((prev) =>
        prev.map((patient) => ({
          ...patient,
          vitals: {
            ...patient.vitals,
            hr: Math.max(50, Math.min(120, patient.vitals.hr + (Math.random() - 0.5) * 5)),
            spo2: Math.max(85, Math.min(100, patient.vitals.spo2 + (Math.random() - 0.5) * 2)),
          },
          lastUpdate: new Date(),
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const units = ["all", ...Array.from(new Set(mockPatients.map((p) => p.unit)))]
  const newAlertsCount = alerts.filter((a) => a.status === "new").length

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.mrn.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesUnit = selectedUnit === "all" || patient.unit === selectedUnit
    const matchesStatus = selectedStatus === "all" || patient.status === selectedStatus
    return matchesSearch && matchesUnit && matchesStatus
  })

  return (
    <div className="min-h-screen bg-background">
      <AlertNotification alerts={alerts} />

      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">Health Monitor</h1>
                <p className="text-sm text-muted-foreground">Real-Time Patient Vitals</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="relative bg-transparent" asChild>
                <Link href="/alerts">
                  <Bell className="h-4 w-4 mr-2" />
                  Alerts
                  {newAlertsCount > 0 && (
                    <Badge className="ml-2 bg-critical text-critical-foreground">{newAlertsCount}</Badge>
                  )}
                </Link>
              </Button>
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4" />
                <span className="font-medium">{mockUser.name}</span>
                <Badge variant="outline">{mockUser.role}</Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground">Across all units</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-critical" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-critical">
                {patients.filter((p) => p.status === "critical").length}
              </div>
              <p className="text-xs text-muted-foreground">Require immediate attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Watch</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">
                {patients.filter((p) => p.status === "watch").length}
              </div>
              <p className="text-xs text-muted-foreground">Monitoring closely</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newAlertsCount}</div>
              <p className="text-xs text-muted-foreground">Unacknowledged</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or MRN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            >
              {units.map((unit) => (
                <option key={unit} value={unit}>
                  {unit === "all" ? "All Units" : unit}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            >
              <option value="all">All Status</option>
              <option value="ok">OK</option>
              <option value="watch">Watch</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Patient List */}
        <div className="space-y-4">
          {filteredPatients.map((patient) => (
            <Card key={patient.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Patient Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <Link
                            href={`/patient/${patient.id}`}
                            className="text-lg font-semibold hover:text-primary transition-colors"
                          >
                            {patient.name}
                          </Link>
                          <StatusBadge status={patient.status} />
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            {patient.deviceStatus === "online" ? (
                              <Wifi className="h-3 w-3 text-success" />
                            ) : (
                              <WifiOff className="h-3 w-3 text-warning" />
                            )}
                            <span>{patient.deviceStatus}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span>MRN: {patient.mrn}</span>
                          <span>
                            {patient.age}y {patient.gender}
                          </span>
                          <span>
                            {patient.unit} - Room {patient.room}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Updated {Math.floor((Date.now() - patient.lastUpdate.getTime()) / 1000)}s ago
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Vitals Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                      <VitalCard type="hr" value={patient.vitals.hr} label="Heart Rate" unit="bpm" />
                      <VitalCard type="spo2" value={patient.vitals.spo2} label="SpO₂" unit="%" />
                      <VitalCard type="bp" value={patient.vitals.bp} label="Blood Pressure" unit="mmHg" />
                      <VitalCard type="rr" value={patient.vitals.rr} label="Resp. Rate" unit="/min" />
                      <VitalCard type="temp" value={patient.vitals.temp} label="Temperature" unit="°C" />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Button asChild className="flex-1 lg:flex-none">
                      <Link href={`/patient/${patient.id}`}>View Details</Link>
                    </Button>
                    <Button variant="outline" className="flex-1 lg:flex-none bg-transparent">
                      Add Note
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No patients found matching your filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
