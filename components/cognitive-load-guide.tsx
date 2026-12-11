'use client'

import { Card } from '@/components/ui/card'
import {
  Brain,
  TrendingDown,
  AlertCircle,
  Zap,
  Eye,
  Clock,
  BarChart3,
} from 'lucide-react'

export function CognitiveLoadGuide() {
  const concepts = [
    {
      id: 1,
      icon: Brain,
      color: 'from-blue-500 to-blue-600',
      title: 'Cognitive Load Score',
      description: 'Measures the total mental effort required to process and understand your dataset.',
      details: [
        'Range: 0-100 (higher = more complex)',
        'Considers data size, types, and variability',
        'Impacts decision-making speed and accuracy',
        'Higher scores = more training/support needed',
      ],
      use_case:
        'Use this to assess whether your UI/data presentation matches user capability. Scores above 75 suggest need for UI redesign.',
      before_after: {
        before: '78 - High cognitive strain',
        after: '52 - Manageable with proper visualization',
      },
    },
    {
      id: 2,
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      title: 'Effort Score (1-10)',
      description: 'Practical effort scale representing how much work is needed to process the data.',
      details: [
        '1-3: Minimal effort (simple datasets)',
        '4-6: Moderate effort (standard complexity)',
        '7-10: High effort (complex scenarios)',
        'Directly correlates with task completion time',
      ],
      use_case:
        'Effort scores help prioritize automation. High scores indicate tasks that would benefit most from AI/automation tools.',
      before_after: {
        before: '8.2 - Requires 15+ minutes per analysis',
        after: '4.5 - Reduces to 5-7 minutes with better UI',
      },
    },
    {
      id: 3,
      icon: BarChart3,
      color: 'from-purple-500 to-pink-600',
      title: 'Complexity Index',
      description: 'Combines multiple factors to create a unified complexity measurement.',
      details: [
        'Data type variety (mixed types = higher)',
        'Statistical variance (high variance = higher)',
        'Missing data percentage (gaps = higher)',
        'Dimensional relationships (interconnected = higher)',
      ],
      use_case:
        'Index scores help predict learning curves for new users. Higher complexity may require more onboarding.',
      before_after: {
        before: '0.82 - Complex multi-dimensional data',
        after: '0.55 - Simplified structure with aggregations',
      },
    },
    {
      id: 4,
      icon: Clock,
      color: 'from-green-500 to-teal-600',
      title: 'Processing Time per Record',
      description: 'Estimated milliseconds required to mentally process each data record.',
      details: [
        'Baseline: Simple numeric data = 50-100ms',
        'Mixed types add 20-50ms per type',
        'Sparse data (missing values) adds 30-80ms',
        'Critical for determining scalability',
      ],
      use_case:
        'Use to assess whether datasets exceed human working memory limits. Data requiring >500ms per record needs pre-processing.',
      before_after: {
        before: '320ms per record (too high)',
        after: '140ms per record (achievable)',
      },
    },
    {
      id: 5,
      icon: AlertCircle,
      color: 'from-red-500 to-rose-600',
      title: 'Error Propensity',
      description: 'Likelihood of human error when manually processing this data.',
      details: [
        'High complexity = higher error rates',
        'Missing data increases interpretation errors',
        'Inconsistent formats cause mistakes',
        'Research shows 20-40% error rates with high cognitive load',
      ],
      use_case:
        'Error propensity indicates where automated validation and visual cues matter most. Critical for compliance domains.',
      before_after: {
        before: '32% - High error risk in decisions',
        after: '8% - Minimal error risk with safeguards',
      },
    },
    {
      id: 6,
      icon: Eye,
      color: 'from-indigo-500 to-blue-600',
      title: 'Information Density',
      description: 'Amount of meaningful information per visual element or data record.',
      details: [
        'Measured in data points per screen area',
        'Optimal density: 20-30 items per view',
        'Above 50 items causes context switching',
        'Below 5 items wastes screen real estate',
      ],
      use_case:
        'Density analysis guides dashboard layout. Too dense causes eye strain; too sparse wastes space.',
      before_after: {
        before: '127 data points/view (overwhelming)',
        after: '28 data points/view (optimal)',
      },
    },
  ]

  return (
    <div className="space-y-6">
      {/* Main Definition */}
      <Card className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white border-slate-700">
        <div className="flex gap-4 items-start">
          <Brain className="w-12 h-12 text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-2xl font-bold mb-2">What is Cognitive Load?</h2>
            <p className="text-slate-300 leading-relaxed">
              Cognitive load refers to the amount of mental effort required to understand and interact with your
              data. It's a fundamental concept from cognitive psychology that directly impacts decision-making speed,
              accuracy, and user satisfaction. The goal of data science UI design is to reduce unnecessary cognitive
              load while preserving critical information.
            </p>
            <p className="text-slate-400 text-sm mt-3 italic">
              "The human brain can only process a limited amount of information at once. When cognitive load exceeds
              working memory capacity, errors increase exponentially and decisions suffer."
            </p>
          </div>
        </div>
      </Card>

      {/* Why It Matters Section */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <TrendingDown className="w-6 h-6 text-blue-600" />
          Why Reducing Cognitive Load Matters
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 border border-blue-100">
            <p className="font-semibold text-blue-900 mb-2">Faster Decision Making</p>
            <p className="text-sm text-slate-700">
              Users spend less time interpreting data and more time acting on insights. 30-50% faster analysis is typical.
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-green-100">
            <p className="font-semibold text-green-900 mb-2">Higher Accuracy</p>
            <p className="text-sm text-slate-700">
              Clear information reduces interpretation errors. Error rates drop from 20-40% to under 5% with optimized load.
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-amber-100">
            <p className="font-semibold text-amber-900 mb-2">Reduced Training Time</p>
            <p className="text-sm text-slate-700">
              Simpler interfaces require less onboarding. New users become productive 3-4x faster.
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-100">
            <p className="font-semibold text-purple-900 mb-2">Better User Satisfaction</p>
            <p className="text-sm text-slate-700">
              Reduced mental strain leads to higher satisfaction, adoption, and retention rates.
            </p>
          </div>
        </div>
      </Card>

      {/* Detailed Metrics */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-foreground">Cognitive Load Metrics Explained</h3>
        <div className="grid gap-4">
          {concepts.map((concept) => {
            const Icon = concept.icon
            return (
              <Card
                key={concept.id}
                className="p-6 hover:shadow-lg transition-all duration-300 border-l-4"
                style={{
                  borderLeftColor: concept.color.split(' ')[0] === 'from-blue-500' ? '#3b82f6' : '#' + concept.id,
                }}
              >
                <div className="flex gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${concept.color} text-white flex-shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-foreground mb-2">{concept.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{concept.description}</p>

                    {/* Key Details */}
                    <div className="bg-slate-50 rounded-lg p-3 mb-4">
                      <p className="text-xs font-semibold text-slate-700 mb-2">Key Details:</p>
                      <ul className="space-y-1">
                        {concept.details.map((detail, idx) => (
                          <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-blue-500 font-bold mt-0.5">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Use Case */}
                    <div className="bg-blue-50 rounded-lg p-3 mb-4 border border-blue-200">
                      <p className="text-xs font-semibold text-blue-900 mb-1">Use Case:</p>
                      <p className="text-xs text-blue-800">{concept.use_case}</p>
                    </div>

                    {/* Before/After */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                        <p className="text-xs font-semibold text-red-900 mb-1">Before Optimization</p>
                        <p className="text-xs text-red-800 font-medium">{concept.before_after.before}</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <p className="text-xs font-semibold text-green-900 mb-1">After Optimization</p>
                        <p className="text-xs text-green-800 font-medium">{concept.before_after.after}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Best Practices */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-teal-50 border-green-200">
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-green-600" />
          Best Practices to Reduce Cognitive Load
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Progressive Disclosure',
              desc: 'Show only the most relevant data first. Hide advanced options. Let users drill down.',
            },
            {
              title: 'Color Encoding',
              desc: 'Use consistent colors to represent categories. Reduce need for text reading.',
            },
            {
              title: 'Aggregation',
              desc: 'Combine related data into summaries. Show details on demand, not by default.',
            },
            {
              title: 'Consistent Patterns',
              desc: 'Repeat successful patterns across your UI. Predictability reduces mental load.',
            },
            {
              title: 'Clear Labels',
              desc: 'Use plain language. Define technical terms. Avoid ambiguous abbreviations.',
            },
            {
              title: 'Whitespace',
              desc: 'Give elements room to breathe. Dense layouts strain attention and memory.',
            },
          ].map((practice, idx) => (
            <div key={idx} className="bg-white rounded-lg p-4 border border-green-100">
              <p className="font-semibold text-green-900 mb-2">{practice.title}</p>
              <p className="text-sm text-slate-700">{practice.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
