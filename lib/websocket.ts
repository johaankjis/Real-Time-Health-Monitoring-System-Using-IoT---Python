import type { Patient, Alert } from "./types"

export type WebSocketMessage =
  | { type: "vitals.update"; data: Patient }
  | { type: "alert.new"; data: Alert }
  | { type: "alert.update"; data: Alert }
  | { type: "patient.status"; data: { patientId: string; deviceStatus: "online" | "degraded" | "offline" } }

export class HealthMonitorWebSocket {
  private ws: WebSocket | null = null
  private reconnectTimeout: NodeJS.Timeout | null = null
  private listeners: Map<string, Set<(data: any) => void>> = new Map()

  constructor(private url: string) {}

  connect() {
    if (typeof window === "undefined") return

    try {
      this.ws = new WebSocket(this.url)

      this.ws.onopen = () => {
        console.log("[v0] WebSocket connected")
      }

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data)
          this.emit(message.type, message.data)
        } catch (error) {
          console.error("[v0] Failed to parse WebSocket message:", error)
        }
      }

      this.ws.onerror = (error) => {
        console.error("[v0] WebSocket error:", error)
      }

      this.ws.onclose = () => {
        console.log("[v0] WebSocket disconnected, reconnecting...")
        this.reconnectTimeout = setTimeout(() => this.connect(), 3000)
      }
    } catch (error) {
      console.error("[v0] Failed to connect WebSocket:", error)
    }
  }

  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
    }
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  on(event: string, callback: (data: any) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event)!.add(callback)
  }

  off(event: string, callback: (data: any) => void) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.delete(callback)
    }
  }

  private emit(event: string, data: any) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.forEach((callback) => callback(data))
    }
  }
}

// Singleton instance
let wsInstance: HealthMonitorWebSocket | null = null

export function getWebSocketInstance(): HealthMonitorWebSocket {
  if (!wsInstance) {
    // In production, this would be an environment variable
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws"
    wsInstance = new HealthMonitorWebSocket(wsUrl)
  }
  return wsInstance
}
