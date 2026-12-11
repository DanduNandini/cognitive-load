'use client'

import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface DataVisualizerProps {
  data: any[]
}

export function DataVisualizer({ data }: DataVisualizerProps) {
  const numericColumns = useMemo(() => {
    if (data.length === 0) return []
    return Object.keys(data[0]).filter(
      (key) => typeof data[0][key] === 'number'
    )
  }, [data])

  const chartData = useMemo(() => {
    if (numericColumns.length === 0) return []
    // Limit to first 50 rows for performance
    return data.slice(0, Math.min(50, data.length))
  }, [data, numericColumns])

  const summaryData = useMemo(() => {
    if (numericColumns.length === 0) return []
    
    return numericColumns.map((col) => {
      const values = data.map((d) => d[col]).filter((v) => typeof v === 'number')
      const sum = values.reduce((a, b) => a + b, 0)
      const mean = sum / values.length
      const max = Math.max(...values)
      const min = Math.min(...values)

      return {
        name: col.slice(0, 15),
        fullName: col,
        mean: Math.round(mean * 100) / 100,
        max,
        min,
        range: max - min,
      }
    })
  }, [data, numericColumns])

  const radarData = useMemo(() => {
    if (numericColumns.length === 0) return []
    
    return numericColumns.slice(0, 6).map((col) => {
      const values = data.map((d) => d[col]).filter((v) => typeof v === 'number')
      const max = Math.max(...values)
      const min = Math.min(...values)
      const mean = values.reduce((a, b) => a + b, 0) / values.length
      
      // Normalize to 0-100 scale
      const normalized = ((mean - min) / (max - min + 1)) * 100
      
      return {
        name: col.slice(0, 10),
        value: Math.round(normalized),
      }
    })
  }, [data, numericColumns])

  if (data.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">
          Upload a dataset to view visualizations
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="scatter">Relationships</TabsTrigger>
          <TabsTrigger value="profile">Data Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-4 text-foreground">
              Numeric Columns Summary
            </h3>
            {summaryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={summaryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="max" fill="hsl(var(--accent))" name="Max Value" />
                  <Bar dataKey="mean" fill="hsl(var(--primary))" name="Mean" />
                  <Bar dataKey="min" fill="hsl(var(--muted))" name="Min Value" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">
                No numeric columns found in dataset
              </p>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-4 text-foreground">
              Data Distribution
            </h3>
            {chartData.length > 0 && numericColumns.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={(_, index) => `Row ${index + 1}`} />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                    }}
                  />
                  <Legend />
                  {numericColumns.slice(0, 3).map((col, idx) => (
                    <Line
                      key={col}
                      type="monotone"
                      dataKey={col}
                      stroke={
                        idx === 0
                          ? 'hsl(var(--primary))'
                          : idx === 1
                            ? 'hsl(var(--accent))'
                            : 'hsl(var(--muted))'
                      }
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">
                No numeric data available for distribution chart
              </p>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="scatter" className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-4 text-foreground">
              Variable Relationships
            </h3>
            {chartData.length > 0 && numericColumns.length >= 2 ? (
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={numericColumns[0]} name={numericColumns[0]} />
                  <YAxis dataKey={numericColumns[1]} name={numericColumns[1]} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                    }}
                    cursor={{ strokeDasharray: '3 3' }}
                  />
                  <Scatter
                    name="Data Points"
                    data={chartData}
                    fill="hsl(var(--primary))"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">
                Need at least 2 numeric columns for relationship analysis
              </p>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-4 text-foreground">
              Data Profile Radar
            </h3>
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="name" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Normalized Value"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">
                No numeric columns available for profile
              </p>
            )}
          </Card>
        </TabsContent>
      </Tabs>

      {/* Data Summary Stats */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 text-foreground">Dataset Overview</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total Rows</p>
            <p className="text-2xl font-bold text-foreground">{data.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Columns</p>
            <p className="text-2xl font-bold text-foreground">
              {Object.keys(data[0] || {}).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Numeric Columns</p>
            <p className="text-2xl font-bold text-foreground">
              {numericColumns.length}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
