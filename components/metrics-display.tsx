'use client'

import { CognitiveMetrics } from '@/lib/cognitive-load'
import { Card } from '@/components/ui/card'
import { TrendingDown, BarChart3, AlertCircle, Zap } from 'lucide-react'

interface MetricsDisplayProps {
  metrics: CognitiveMetrics
  title?: string
  variant?: 'default' | 'warning' | 'success'
}

export function MetricsDisplay({ 
  metrics, 
  title = 'Cognitive Load Metrics',
  variant = 'default'
}: MetricsDisplayProps) {
  
  const variantStyles = {
    default: 'from-blue-50 to-indigo-50 border-blue-200',
    warning: 'from-red-50 to-orange-50 border-red-200',
    success: 'from-green-50 to-emerald-50 border-green-200',
  }
  const metricItems = [
    {
      icon: BarChart3,
      label: 'Cognitive Load',
      value: (metrics.cognitiveLoadScore || metrics.baseCognitiveLoad || 0).toFixed(1),
      unit: 'points',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Zap,
      label: 'Effort Score',
      value: metrics.effortScore.toFixed(1),
      unit: '/10',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: AlertCircle,
      label: 'Complexity Index',
      value: metrics.complexityIndex.toFixed(1),
      unit: 'index',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: TrendingDown,
      label: 'Error Propensity',
      value: (metrics.errorPropensity * 100).toFixed(1),
      unit: '%',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
    },
  ]

  return (
    <div className="space-y-4">
      <Card className={`p-6 bg-gradient-to-r ${variantStyles[variant]}`}>
        <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metricItems.map((metric) => {
            const Icon = metric.icon
            return (
              <Card key={metric.label} className="p-4 bg-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">
                    {metric.label}
                  </p>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-foreground">
                      {metric.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {metric.unit}
                    </span>
                  </div>
                </div>
                <div className={`${metric.bgColor} p-2 rounded-lg`}>
                  <Icon className={`w-5 h-5 ${metric.color}`} />
                </div>
              </div>
            </Card>
            )
          })}
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4 bg-white">
            <p className="text-sm text-muted-foreground font-medium mb-2">
              Information Density
            </p>
            <p className="text-2xl font-bold text-foreground">
              {metrics.informationDensity.toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              info per record
            </p>
          </Card>

          <Card className="p-4 bg-white">
            <p className="text-sm text-muted-foreground font-medium mb-2">
              Processing Time
            </p>
            <p className="text-2xl font-bold text-foreground">
              {metrics.processingTimeMs || metrics.processingTime || 0}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              ms per row
            </p>
          </Card>
        </div>
      </Card>
    </div>
  )
}
