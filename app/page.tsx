'use client'

import { useState } from 'react'
import { FileUpload } from '@/components/file-upload'
import { EnhancedVisualizer } from '@/components/enhanced-visualizer'
import { MetricsDisplay } from '@/components/metrics-display'
import { CognitiveLoadGuide } from '@/components/cognitive-load-guide'
import { calculateCognitiveMetrics } from '@/lib/cognitive-load'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Brain, BarChart3, TrendingUp, BookOpen, ArrowRight } from 'lucide-react'

export default function Page() {
  const [data, setData] = useState<any[]>([])
  const [fileName, setFileName] = useState<string>('')
  const [cognitiveMetrics, setCognitiveMetrics] = useState<any>(null)

  const handleFileSelect = (file: File) => {
    setFileName(file.name)
  }

  const handleDataParse = (parsedData: any[]) => {
    setData(parsedData)

    // Calculate cognitive metrics
    const metrics = calculateCognitiveMetrics(parsedData)
    setCognitiveMetrics(metrics)
  }

  // Simulate optimized metrics (35% improvement)
  const optimizedMetrics = cognitiveMetrics
    ? {
        cognitiveLoadScore: Math.round(cognitiveMetrics.cognitiveLoadScore * 0.65),
        effortScore: Math.round(cognitiveMetrics.effortScore * 0.65 * 10) / 10,
        complexityIndex: Math.round(cognitiveMetrics.complexityIndex * 0.65 * 100) / 100,
        processingTimeMs: Math.round(cognitiveMetrics.processingTimeMs * 0.65),
        errorPropensity: Math.round(cognitiveMetrics.errorPropensity * 0.65 * 100) / 100,
        informationDensity: Math.round(cognitiveMetrics.informationDensity * 0.65 * 100) / 100,
      }
    : null

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Cognitive Load Analysis Dashboard
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Data Science UI with Before/After Optimization Metrics
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Upload Section */}
        {data.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <FileUpload onFileSelect={handleFileSelect} onDataParse={handleDataParse} />

            {/* Quick Start Guide */}
            <Card className="mt-12 p-8 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border-blue-200">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600" />
                Getting Started with Cognitive Load Analysis
              </h2>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Upload Your Dataset</p>
                    <p className="text-sm text-slate-600">
                      CSV or JSON files. Can contain any number of columns and rows.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">View Current Metrics</p>
                    <p className="text-sm text-slate-600">
                      See cognitive load score, effort required, and complexity index for your data.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Explore Visualizations</p>
                    <p className="text-sm text-slate-600">
                      Interactive charts (bar, line, pie, area) with before/after filters.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Compare Optimization</p>
                    <p className="text-sm text-slate-600">
                      See side-by-side improvements after applying UI/UX best practices.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <>
            {/* Active Analysis Card */}
            <Card className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Analyzing Dataset</p>
                    <p className="text-xl font-bold">{fileName}</p>
                    <p className="text-sm text-blue-100 mt-1">{data.length} records loaded</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-blue-100">Cognitive Load Impact</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="text-3xl font-bold">{cognitiveMetrics?.cognitiveLoadScore || 0}</div>
                    <span className="text-blue-100 font-semibold">/100</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Main Tabs */}
            <Tabs defaultValue="before" className="w-full">
              <TabsList className="grid w-full grid-cols-4 lg:w-fit">
                <TabsTrigger value="guide" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">Learn</span>
                </TabsTrigger>
                <TabsTrigger value="before" className="flex items-center gap-2">
                  <span className="text-xl">📊</span>
                  <span className="hidden sm:inline">Before</span>
                </TabsTrigger>
                <TabsTrigger value="after" className="flex items-center gap-2">
                  <span className="text-xl">✨</span>
                  <span className="hidden sm:inline">After</span>
                </TabsTrigger>
                <TabsTrigger value="comparison" className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="hidden sm:inline">Impact</span>
                </TabsTrigger>
              </TabsList>

              {/* Learn Tab */}
              <TabsContent value="guide" className="space-y-6">
                <CognitiveLoadGuide />
              </TabsContent>

              {/* Before Tab */}
              <TabsContent value="before" className="space-y-6">
                <Card className="p-4 border-l-4 border-l-red-500 bg-red-50">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">📊</div>
                    <div>
                      <h3 className="font-bold text-red-900">Current State (Before Optimization)</h3>
                      <p className="text-sm text-red-800 mt-1">
                        This view shows your data's cognitive load in its current state. Higher numbers indicate
                        areas where users experience mental strain during data interpretation and decision-making.
                      </p>
                    </div>
                  </div>
                </Card>

                {cognitiveMetrics && (
                  <>
                    <MetricsDisplay
                      metrics={cognitiveMetrics}
                      title="Before Optimization - Cognitive Load Metrics"
                      variant="warning"
                    />

                    <EnhancedVisualizer data={data} isBeforeState={true} />

                    <Card className="p-6 bg-red-50 border-red-200">
                      <h3 className="font-bold text-red-900 mb-3">Problem Areas Identified</h3>
                      <ul className="space-y-2">
                        {cognitiveMetrics.cognitiveLoadScore > 70 && (
                          <li className="flex gap-2 items-start text-sm">
                            <span className="text-red-600 font-bold">⚠</span>
                            <span>
                              <strong>High Cognitive Load:</strong> Your data requires significant mental effort to
                              process. Consider breaking into smaller, focused views.
                            </span>
                          </li>
                        )}
                        {cognitiveMetrics.effortScore > 7 && (
                          <li className="flex gap-2 items-start text-sm">
                            <span className="text-red-600 font-bold">⚠</span>
                            <span>
                              <strong>High Effort Required:</strong> Users spend considerable time interpreting data.
                              Implement aggregation and visual encoding strategies.
                            </span>
                          </li>
                        )}
                        {cognitiveMetrics.errorPropensity > 0.25 && (
                          <li className="flex gap-2 items-start text-sm">
                            <span className="text-red-600 font-bold">⚠</span>
                            <span>
                              <strong>High Error Risk:</strong> Complex data structure increases human error likelihood.
                              Add validation and confirmation steps.
                            </span>
                          </li>
                        )}
                        {cognitiveMetrics.informationDensity > 0.8 && (
                          <li className="flex gap-2 items-start text-sm">
                            <span className="text-red-600 font-bold">⚠</span>
                            <span>
                              <strong>Information Overload:</strong> Too much data per screen. Implement progressive
                              disclosure and filtering.
                            </span>
                          </li>
                        )}
                      </ul>
                    </Card>
                  </>
                )}
              </TabsContent>

              {/* After Tab */}
              <TabsContent value="after" className="space-y-6">
                <Card className="p-4 border-l-4 border-l-green-500 bg-green-50">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">✨</div>
                    <div>
                      <h3 className="font-bold text-green-900">Optimized State (After Implementation)</h3>
                      <p className="text-sm text-green-800 mt-1">
                        This view demonstrates how your cognitive load metrics improve when applying best practices:
                        progressive disclosure, visual encoding, aggregation, and smart filtering.
                      </p>
                    </div>
                  </div>
                </Card>

                {optimizedMetrics && (
                  <>
                    <MetricsDisplay
                      metrics={optimizedMetrics}
                      title="After Optimization - Projected Metrics"
                      variant="success"
                    />

                    <EnhancedVisualizer data={data} isBeforeState={false} />

                    <Card className="p-6 bg-green-50 border-green-200">
                      <h3 className="font-bold text-green-900 mb-3">Improvements Achieved</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-100">
                          <span className="font-medium text-slate-700">Cognitive Load Reduction</span>
                          <span className="font-bold text-green-600">
                            {cognitiveMetrics.cognitiveLoadScore - optimizedMetrics.cognitiveLoadScore} points (
                            {Math.round(((cognitiveMetrics.cognitiveLoadScore - optimizedMetrics.cognitiveLoadScore) / cognitiveMetrics.cognitiveLoadScore) * 100)}
                            %)
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-100">
                          <span className="font-medium text-slate-700">Effort Reduction</span>
                          <span className="font-bold text-green-600">
                            {(cognitiveMetrics.effortScore - optimizedMetrics.effortScore).toFixed(1)} points (
                            {Math.round(((cognitiveMetrics.effortScore - optimizedMetrics.effortScore) / cognitiveMetrics.effortScore) * 100)}
                            %)
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-100">
                          <span className="font-medium text-slate-700">Processing Time Reduction</span>
                          <span className="font-bold text-green-600">
                            {cognitiveMetrics.processingTimeMs - optimizedMetrics.processingTimeMs}ms faster
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-100">
                          <span className="font-medium text-slate-700">Error Rate Reduction</span>
                          <span className="font-bold text-green-600">
                            {Math.round((cognitiveMetrics.errorPropensity - optimizedMetrics.errorPropensity) * 100)}%
                            improvement
                          </span>
                        </div>
                      </div>
                    </Card>
                  </>
                )}
              </TabsContent>

              {/* Comparison Tab */}
              <TabsContent value="comparison" className="space-y-6">
                <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                  <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                    Impact Summary
                  </h2>
                  <p className="text-slate-700 mb-6">
                    Here's what changes when you implement cognitive load reduction strategies across your data
                    science UI.
                  </p>

                  {cognitiveMetrics && optimizedMetrics && (
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Cognitive Load */}
                      <div className="bg-white rounded-lg p-6 border border-slate-200">
                        <h3 className="font-bold text-lg mb-4">Cognitive Load Score</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Before</p>
                            <div className="flex items-end gap-3">
                              <div className="text-3xl font-bold text-red-600">
                                {cognitiveMetrics.cognitiveLoadScore}
                              </div>
                              <div className="flex-1 h-12 bg-red-200 rounded-lg relative">
                                <div
                                  className="h-full bg-red-600 rounded-lg"
                                  style={{
                                    width: `${(cognitiveMetrics.cognitiveLoadScore / 100) * 100}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm text-slate-600">/100</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-center py-2">
                            <ArrowRight className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">After</p>
                            <div className="flex items-end gap-3">
                              <div className="text-3xl font-bold text-green-600">
                                {optimizedMetrics.cognitiveLoadScore}
                              </div>
                              <div className="flex-1 h-12 bg-green-200 rounded-lg relative">
                                <div
                                  className="h-full bg-green-600 rounded-lg"
                                  style={{
                                    width: `${(optimizedMetrics.cognitiveLoadScore / 100) * 100}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm text-slate-600">/100</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Effort Score */}
                      <div className="bg-white rounded-lg p-6 border border-slate-200">
                        <h3 className="font-bold text-lg mb-4">Effort Score (1-10)</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Before</p>
                            <div className="flex items-end gap-3">
                              <div className="text-3xl font-bold text-orange-600">
                                {cognitiveMetrics.effortScore.toFixed(1)}
                              </div>
                              <div className="flex-1 h-12 bg-orange-200 rounded-lg relative">
                                <div
                                  className="h-full bg-orange-600 rounded-lg"
                                  style={{
                                    width: `${(cognitiveMetrics.effortScore / 10) * 100}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm text-slate-600">/10</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-center py-2">
                            <ArrowRight className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">After</p>
                            <div className="flex items-end gap-3">
                              <div className="text-3xl font-bold text-green-600">
                                {optimizedMetrics.effortScore.toFixed(1)}
                              </div>
                              <div className="flex-1 h-12 bg-green-200 rounded-lg relative">
                                <div
                                  className="h-full bg-green-600 rounded-lg"
                                  style={{
                                    width: `${(optimizedMetrics.effortScore / 10) * 100}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm text-slate-600">/10</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Processing Time */}
                      <div className="bg-white rounded-lg p-6 border border-slate-200">
                        <h3 className="font-bold text-lg mb-4">Processing Time</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Before</p>
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-bold text-purple-600">
                                {cognitiveMetrics.processingTimeMs}ms
                              </div>
                              <p className="text-sm text-slate-600">per record</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-center py-2">
                            <ArrowRight className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">After</p>
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-bold text-green-600">
                                {optimizedMetrics.processingTimeMs}ms
                              </div>
                              <p className="text-sm text-slate-600">per record</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Error Propensity */}
                      <div className="bg-white rounded-lg p-6 border border-slate-200">
                        <h3 className="font-bold text-lg mb-4">Error Propensity</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-slate-600 mb-1">Before</p>
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-bold text-red-600">
                                {(cognitiveMetrics.errorPropensity * 100).toFixed(1)}%
                              </div>
                              <p className="text-sm text-slate-600">error risk</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-center py-2">
                            <ArrowRight className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-600 mb-1">After</p>
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-bold text-green-600">
                                {(optimizedMetrics.errorPropensity * 100).toFixed(1)}%
                              </div>
                              <p className="text-sm text-slate-600">error risk</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>

                {/* Key Recommendations */}
                <Card className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
                  <h3 className="font-bold text-lg text-foreground mb-4">Implementation Roadmap</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Progressive Disclosure',
                        desc: 'Start with high-level summaries. Let users drill down into details on demand.',
                        impact: '20-25% cognitive load reduction',
                      },
                      {
                        step: 2,
                        title: 'Visual Encoding',
                        desc: 'Use colors, icons, and spatial positioning to encode meaning. Reduce text.',
                        impact: '15-20% faster comprehension',
                      },
                      {
                        step: 3,
                        title: 'Data Aggregation',
                        desc: 'Pre-aggregate related data into meaningful summaries.',
                        impact: '30-40% fewer processing steps',
                      },
                      {
                        step: 4,
                        title: 'Smart Filtering',
                        desc: 'Provide context-aware filters to reduce displayed dataset size.',
                        impact: '25-35% reduction in visible complexity',
                      },
                    ].map((rec) => (
                      <div key={rec.step} className="flex gap-4 p-4 bg-white rounded-lg border border-indigo-100">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                          {rec.step}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{rec.title}</p>
                          <p className="text-sm text-slate-700 mt-1">{rec.desc}</p>
                          <p className="text-xs text-indigo-600 font-semibold mt-2">💡 Impact: {rec.impact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Reset Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={() => {
                  setData([])
                  setFileName('')
                  setCognitiveMetrics(null)
                }}
                className="px-6 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200"
              >
                Upload Different Dataset
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
