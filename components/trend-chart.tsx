"use client"

import { useMemo } from "react"
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import type { VitalTrend } from "@/lib/types"

interface TrendChartProps {
  data: VitalTrend[]
  dataKey: keyof VitalTrend
  secondaryDataKey?: keyof VitalTrend
  label: string
  color: string
  secondaryColor?: string
  thresholds?: {
    warning?: [number, number]
    critical?: [number, number]
  }
}

export function TrendChart({
  data,
  dataKey,
  secondaryDataKey,
  label,
  color,
  secondaryColor,
  thresholds,
}: TrendChartProps) {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      time: point.timestamp.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      value: typeof point[dataKey] === "number" ? point[dataKey] : 0,
      secondaryValue:
        secondaryDataKey && typeof point[secondaryDataKey] === "number" ? point[secondaryDataKey] : undefined,
    }))
  }, [data, dataKey, secondaryDataKey])

  const yDomain = useMemo(() => {
    const values = chartData.map((d) => d.value)
    if (secondaryDataKey) {
      values.push(...chartData.map((d) => d.secondaryValue).filter((v): v is number => v !== undefined))
    }
    const min = Math.min(...values)
    const max = Math.max(...values)
    const padding = (max - min) * 0.1
    return [Math.floor(min - padding), Math.ceil(max + padding)]
  }, [chartData, secondaryDataKey])

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="time"
            className="text-xs"
            tick={{ fill: "hsl(var(--muted-foreground))" }}
            tickLine={{ stroke: "hsl(var(--border))" }}
          />
          <YAxis
            domain={yDomain}
            className="text-xs"
            tick={{ fill: "hsl(var(--muted-foreground))" }}
            tickLine={{ stroke: "hsl(var(--border))" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <Legend />

          {/* Threshold lines */}
          {thresholds?.warning && (
            <>
              <ReferenceLine y={thresholds.warning[0]} stroke="hsl(var(--warning))" strokeDasharray="3 3" />
              <ReferenceLine y={thresholds.warning[1]} stroke="hsl(var(--warning))" strokeDasharray="3 3" />
            </>
          )}
          {thresholds?.critical && (
            <>
              <ReferenceLine y={thresholds.critical[0]} stroke="hsl(var(--critical))" strokeDasharray="5 5" />
              <ReferenceLine y={thresholds.critical[1]} stroke="hsl(var(--critical))" strokeDasharray="5 5" />
            </>
          )}

          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            name={label}
            isAnimationActive={false}
          />
          {secondaryDataKey && secondaryColor && (
            <Line
              type="monotone"
              dataKey="secondaryValue"
              stroke={secondaryColor}
              strokeWidth={2}
              dot={false}
              name={`${label} (Secondary)`}
              isAnimationActive={false}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
