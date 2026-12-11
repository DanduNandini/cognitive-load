'use client'

import { useState, useMemo } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, Filter } from 'lucide-react'

const CHART_COLORS = [
  '#3b82f6', // Blue
  '#ef4444', // Red
  '#10b981', // Green
  '#f59e0b', // Amber
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
  '#f97316', // Orange
]

interface EnhancedVisualizerProps {
  data: any[]
  isBeforeState?: boolean
}

export function EnhancedVisualizer({ data, isBeforeState = true }: EnhancedVisualizerProps) {
  const [filterValue, setFilterValue] = useState<number>(0)
  const [activeChart, setActiveChart] = useState<'all' | 'bar' | 'line' | 'pie' | 'area'>('all')

  const numericColumns = useMemo(() => {
    if (data.length === 0) return []
    return Object.keys(data[0]).filter(
      (key) => typeof data[0][key] === 'number'
    )
  }, [data])

  const filteredData = useMemo(() => {
    if (filterValue === 0) return data
    const threshold = data.length * (filterValue / 100)
    return data.slice(0, Math.max(threshold, 1))
  }, [data, filterValue])

  // Bar Chart Data - Summary Statistics
  const barChartData = useMemo(() => {
    if (numericColumns.length === 0) return []
    return numericColumns.slice(0, 6).map((col) => {
      const values = filteredData.map((d) => d[col]).filter((v) => typeof v === 'number')
      return {
        name: col.slice(0, 12),
        avg: Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 100) / 100,
        max: Math.max(...values),
      }
    })
  }, [filteredData, numericColumns])

  // Line Chart Data - Trend Analysis
  const lineChartData = useMemo(() => {
    if (numericColumns.length === 0) return []
    const displayRows = Math.min(50, filteredData.length)
    return filteredData.slice(0, displayRows).map((row, idx) => {
      const obj: any = { index: idx + 1 }
      numericColumns.slice(0, 3).forEach((col) => {
        obj[col] = row[col]
      })
      return obj
    })
  }, [filteredData, numericColumns])

  // Pie Chart Data - Distribution
  const pieChartData = useMemo(() => {
    if (numericColumns.length === 0) return []
    return numericColumns.slice(0, 5).map((col) => {
      const values = filteredData.map((d) => d[col]).filter((v) => typeof v === 'number')
      const sum = values.reduce((a, b) => a + b, 0)
      return {
        name: col.slice(0, 10),
        value: Math.round(sum * 100) / 100,
      }
    })
  }, [filteredData, numericColumns])

  // Area Chart Data - Cumulative Trend
  const areaChartData = useMemo(() => {
    if (numericColumns.length === 0) return []
    const displayRows = Math.min(30, filteredData.length)
    let cumulativeSum = 0
    return filteredData.slice(0, displayRows).map((row, idx) => {
      const firstNumeric = numericColumns[0]
      const value = row[firstNumeric] || 0
      cumulativeSum += value
      return {
        time: `T${idx + 1}`,
        cumulative: Math.round(cumulativeSum * 100) / 100,
        current: Math.round(value * 100) / 100,
      }
    })
  }, [filteredData, numericColumns])

  if (data.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">Upload a dataset to view visualizations</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <Card className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-foreground">Data Filter</p>
              <p className="text-xs text-muted-foreground">
                {filterValue === 0 ? 'All records' : `${filterValue}% of records`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={filterValue}
              onChange={(e) => setFilterValue(Number(e.target.value))}
              className="w-48 h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-sm font-semibold text-blue-600 min-w-12">{filterValue}%</span>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <p className="text-xs text-muted-foreground">
            State: <span className={`font-semibold ${isBeforeState ? 'text-red-600' : 'text-green-600'}`}>
              {isBeforeState ? 'BEFORE Optimization' : 'AFTER Optimization'}
            </span>
          </p>
        </div>
      </Card>

      {/* Chart Selection */}
      <div className="flex gap-2 flex-wrap">
        {[
          { id: 'all', label: 'All Charts', icon: '📊' },
          { id: 'bar', label: 'Bar Chart', icon: '📈' },
          { id: 'line', label: 'Line Chart', icon: '📉' },
          { id: 'pie', label: 'Pie Chart', icon: '🥧' },
          { id: 'area', label: 'Area Chart', icon: '📐' },
        ].map((chart) => (
          <Button
            key={chart.id}
            onClick={() => setActiveChart(chart.id as any)}
            variant={activeChart === chart.id ? 'default' : 'outline'}
            className="text-sm"
          >
            {chart.icon} {chart.label}
          </Button>
        ))}
      </div>

      {/* Charts Grid */}
      <div className={`grid gap-6 ${activeChart === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Bar Chart */}
        {(activeChart === 'all' || activeChart === 'bar') && (
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-blue-200">
            <div className="mb-4">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <span className="text-2xl">📊</span> Summary Statistics
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Average and Maximum values across numeric columns
              </p>
            </div>
            {barChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '2px solid #3b82f6',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value}`, '']}
                  />
                  <Legend />
                  <Bar dataKey="avg" fill="#3b82f6" name="Average" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="max" fill="#ef4444" name="Maximum" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-8">No numeric data</p>
            )}
          </Card>
        )}

        {/* Line Chart */}
        {(activeChart === 'all' || activeChart === 'line') && (
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-green-200">
            <div className="mb-4">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <span className="text-2xl">📉</span> Trend Analysis
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Data progression across records
              </p>
            </div>
            {lineChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="index" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '2px solid #10b981',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  {numericColumns.slice(0, 3).map((col, idx) => (
                    <Line
                      key={col}
                      type="monotone"
                      dataKey={col}
                      stroke={CHART_COLORS[idx]}
                      strokeWidth={3}
                      dot={false}
                      isAnimationActive={true}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-8">No numeric data</p>
            )}
          </Card>
        )}

        {/* Pie Chart */}
        {(activeChart === 'all' || activeChart === 'pie') && (
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-amber-200">
            <div className="mb-4">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <span className="text-2xl">🥧</span> Distribution Analysis
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Proportion of total values per column
              </p>
            </div>
            {pieChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '2px solid #f59e0b',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value}`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-8">No numeric data</p>
            )}
          </Card>
        )}

        {/* Area Chart */}
        {(activeChart === 'all' || activeChart === 'area') && (
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-purple-200">
            <div className="mb-4">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <span className="text-2xl">📐</span> Cumulative Growth
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Accumulation over time
              </p>
            </div>
            {areaChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={areaChartData}>
                  <defs>
                    <linearGradient id="colorCum" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="colorCur" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '2px solid #8b5cf6',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="cumulative"
                    stroke="#8b5cf6"
                    fillOpacity={1}
                    fill="url(#colorCum)"
                    name="Cumulative"
                  />
                  <Area
                    type="monotone"
                    dataKey="current"
                    stroke="#ec4899"
                    fillOpacity={1}
                    fill="url(#colorCur)"
                    name="Current Period"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-8">No numeric data</p>
            )}
          </Card>
        )}
      </div>

      {/* Data Summary */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="font-bold text-lg text-foreground mb-4">Dataset Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border border-blue-100">
            <p className="text-sm text-muted-foreground font-medium">Records</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{filteredData.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-green-100">
            <p className="text-sm text-muted-foreground font-medium">Total Columns</p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {Object.keys(data[0] || {}).length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-amber-100">
            <p className="text-sm text-muted-foreground font-medium">Numeric Columns</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">{numericColumns.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-100">
            <p className="text-sm text-muted-foreground font-medium">Data Density</p>
            <p className="text-2xl font-bold text-purple-600 mt-1">
              {Math.round((numericColumns.length / Object.keys(data[0] || {}).length) * 100)}%
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
