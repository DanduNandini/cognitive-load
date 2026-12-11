'use client'

import { BeforeAfterComparison } from '@/lib/cognitive-load'
import { Card } from '@/components/ui/card'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface BeforeAfterComparisonProps {
  comparison: BeforeAfterComparison
}

export function BeforeAfterComparisonDisplay({
  comparison,
}: BeforeAfterComparisonProps) {
  const improvements = [
    {
      label: 'Cognitive Load Reduction',
      value: comparison.improvement.cognitiveLoadReduction,
      before: comparison.before.baseCognitiveLoad,
      after: comparison.after.baseCognitiveLoad,
    },
    {
      label: 'Effort Improvement',
      value: comparison.improvement.effortImprovement,
      before: comparison.before.effortScore,
      after: comparison.after.effortScore,
    },
    {
      label: 'Processing Time Reduction',
      value: comparison.improvement.processingTimeReduction,
      before: comparison.before.processingTime,
      after: comparison.after.processingTime,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-accent/10 via-accent/5 to-transparent rounded-lg p-6 border border-accent/20">
        <div className="text-center">
          <p className="text-sm text-muted-foreground font-medium mb-2">
            Overall Improvement
          </p>
          <div className="flex items-center justify-center gap-3">
            <TrendingUp className="w-6 h-6 text-accent" />
            <span className="text-4xl font-bold text-accent">
              {comparison.improvement.overallImprovementPercent}%
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            with optimization strategies
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {improvements.map((improvement) => (
          <Card key={improvement.label} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-medium text-foreground">{improvement.label}</p>
              <div className="flex items-center gap-1 text-accent">
                <TrendingDown className="w-4 h-4" />
                <span className="font-bold">{improvement.value}%</span>
              </div>
            </div>

            {/* Before/After Comparison Bar */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-12">Before</span>
                <div className="flex-1 h-2 bg-destructive/20 rounded-full relative">
                  <div
                    className="h-full bg-destructive rounded-full"
                    style={{
                      width: `${Math.min(100, (improvement.before / (improvement.before + 10)) * 100)}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground w-16 text-right">
                  {improvement.before.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-12">After</span>
                <div className="flex-1 h-2 bg-accent/20 rounded-full relative">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{
                      width: `${Math.min(100, (improvement.after / (improvement.before + 10)) * 100)}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground w-16 text-right">
                  {improvement.after.toFixed(1)}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Key Findings */}
      <Card className="p-4 bg-primary/5 border border-primary/20">
        <h4 className="font-semibold text-foreground mb-3">Key Findings</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              Cognitive load reduced from{' '}
              <span className="font-semibold text-foreground">
                {comparison.before.baseCognitiveLoad.toFixed(1)}
              </span>{' '}
              to{' '}
              <span className="font-semibold text-foreground">
                {comparison.after.baseCognitiveLoad.toFixed(1)}
              </span>
              points
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              User effort reduced by{' '}
              <span className="font-semibold text-foreground">
                {comparison.improvement.effortImprovement}%
              </span>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              Data processing time decreased by{' '}
              <span className="font-semibold text-foreground">
                {comparison.improvement.processingTimeReduction}%
              </span>
            </span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
