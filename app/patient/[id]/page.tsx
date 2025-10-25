"use client"

import { use, useState, useEffect } from "react"
import { mockPatients, generateMockTrends } from "@/lib/mock-data"
import type { Patient, VitalTrend } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StatusBadge } from "@/components/status-badge"
import { VitalCard } from "@/components/vital-card"
import { TrendChart } from "@/components/trend-chart"
import { ArrowLeft, User, Calendar, MapPin, Activity, FileText, Clock } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [patient, setPatient] = useState<Patient | null>(null)
  const [trends, setTrends] = useState<VitalTrend[]>([])
  const [timeRange, setTimeRange] = useState<"1h" | "6h" | "24h">("24h")

  useEffect(() => {
    const foundPatient = mockPatients.find((p) => p.id === id)
    if (!foundPatient) {
      notFound()
    }
    setPatient(foundPatient)
    setTrends(generateMockTrends(id))
  }, [id])

  // Simulate real-time updates
  useEffect(() => {
    if (!patient) return

    const interval = setInterval(() => {
      setPatient((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          vitals: {
            ...prev.vitals,
            hr: Math.max(50, Math.min(120, prev.vitals.hr + (Math.random() - 0.5) * 5)),
            spo2: Math.max(85, Math.min(100, prev.vitals.spo2 + (Math.random() - 0.5) * 2)),
          },
          lastUpdate: new Date(),
        }
      })

      // Add new trend data point
      setTrends((prev) => {
        const newPoint: VitalTrend = {
          timestamp: new Date(),
          hr: patient.vitals.hr + (Math.random() - 0.5) * 5,
          spo2: patient.vitals.spo2 + (Math.random() - 0.5) * 2,
          systolic: patient.vitals.bp.systolic + (Math.random() - 0.5) * 10,
          diastolic: patient.vitals.bp.diastolic + (Math.random() - 0.5) * 5,
          rr: patient.vitals.rr + (Math.random() - 0.5) * 3,
          temp: patient.vitals.temp + (Math.random() - 0.5) * 0.3,
        }
        return [...prev.slice(-287), newPoint] // Keep last 288 points (24 hours at 5-min intervals)
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [patient])

  if (!patient) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-12 w-12 animate-pulse mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Loading patient data...</p>
        </div>
      </div>
    )
  }

  // Filter trends based on time range
  const getFilteredTrends = () => {
    const now = Date.now()
    const ranges = {
      "1h": 60 * 60 * 1000,
      "6h": 6 * 60 * 60 * 1000,
      "24h": 24 * 60 * 60 * 1000,
    }
    const cutoff = now - ranges[timeRange]
    return trends.filter((t) => t.timestamp.getTime() >= cutoff)
  }

  const filteredTrends = getFilteredTrends()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="h-6 w-px bg-border" />
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-balance">{patient.name}</h1>
                <StatusBadge status={patient.status} />
                <StatusBadge status={patient.deviceStatus} />
              </div>
              <p className="text-sm text-muted-foreground">MRN: {patient.mrn}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Last update: {Math.floor((Date.now() - patient.lastUpdate.getTime()) / 1000)}s ago</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Patient Info & Current Vitals */}
          <div className="space-y-6">
            {/* Patient Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Patient Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Age:</span>
                  <span className="font-medium">
                    {patient.age} years ({patient.gender})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">
                    {patient.unit} - Room {patient.room}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Assigned to:</span>
                  <span className="font-medium">{patient.assignedTo || "Unassigned"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">MRN:</span>
                  <span className="font-medium font-mono">{patient.mrn}</span>
                </div>
              </CardContent>
            </Card>

            {/* Current Vitals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Current Vitals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <VitalCard type="hr" value={patient.vitals.hr} label="Heart Rate" unit="bpm" />
                <VitalCard type="spo2" value={patient.vitals.spo2} label="SpO₂" unit="%" />
                <VitalCard type="bp" value={patient.vitals.bp} label="Blood Pressure" unit="mmHg" />
                <VitalCard type="rr" value={patient.vitals.rr} label="Resp. Rate" unit="/min" />
                <VitalCard type="temp" value={patient.vitals.temp} label="Temperature" unit="°C" />
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-transparent" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Add Clinical Note
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  View Full History
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Trends & Charts */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Vital Signs Trends</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={timeRange === "1h" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTimeRange("1h")}
                    >
                      1H
                    </Button>
                    <Button
                      variant={timeRange === "6h" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTimeRange("6h")}
                    >
                      6H
                    </Button>
                    <Button
                      variant={timeRange === "24h" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTimeRange("24h")}
                    >
                      24H
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="hr" className="w-full">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="hr">Heart Rate</TabsTrigger>
                    <TabsTrigger value="spo2">SpO₂</TabsTrigger>
                    <TabsTrigger value="bp">Blood Pressure</TabsTrigger>
                    <TabsTrigger value="rr">Resp. Rate</TabsTrigger>
                    <TabsTrigger value="temp">Temperature</TabsTrigger>
                  </TabsList>

                  <TabsContent value="hr" className="mt-6">
                    <TrendChart
                      data={filteredTrends}
                      dataKey="hr"
                      label="Heart Rate (bpm)"
                      color="hsl(var(--chart-1))"
                      thresholds={{ warning: [60, 100], critical: [50, 110] }}
                    />
                  </TabsContent>

                  <TabsContent value="spo2" className="mt-6">
                    <TrendChart
                      data={filteredTrends}
                      dataKey="spo2"
                      label="SpO₂ (%)"
                      color="hsl(var(--chart-2))"
                      thresholds={{ warning: [95, 100], critical: [90, 100] }}
                    />
                  </TabsContent>

                  <TabsContent value="bp" className="mt-6">
                    <TrendChart
                      data={filteredTrends}
                      dataKey="systolic"
                      secondaryDataKey="diastolic"
                      label="Blood Pressure (mmHg)"
                      color="hsl(var(--chart-3))"
                      secondaryColor="hsl(var(--chart-4))"
                      thresholds={{
                        warning: [140, 160],
                        critical: [160, 200],
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="rr" className="mt-6">
                    <TrendChart
                      data={filteredTrends}
                      dataKey="rr"
                      label="Respiratory Rate (/min)"
                      color="hsl(var(--chart-5))"
                      thresholds={{ warning: [12, 20], critical: [10, 25] }}
                    />
                  </TabsContent>

                  <TabsContent value="temp" className="mt-6">
                    <TrendChart
                      data={filteredTrends}
                      dataKey="temp"
                      label="Temperature (°C)"
                      color="hsl(var(--chart-1))"
                      thresholds={{ warning: [36, 37.5], critical: [35, 38.5] }}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
