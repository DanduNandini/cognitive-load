export interface CognitiveMetrics {
  cognitiveLoadScore: number
  effortScore: number
  complexityIndex: number
  informationDensity: number
  processingTimeMs: number
  errorPropensity: number
  baseCognitiveLoad?: number // Legacy support
  processingTime?: number // Legacy support
}

export interface BeforeAfterComparison {
  before: CognitiveMetrics
  after: CognitiveMetrics
  improvement: {
    cognitiveLoadReduction: number
    effortImprovement: number
    processingTimeReduction: number
    overallImprovementPercent: number
  }
}

/**
 * Calculate cognitive load based on dataset characteristics
 * This uses a formula based on cognitive load theory
 */
export function calculateCognitiveMetrics(data: any[]): CognitiveMetrics {
  if (data.length === 0) {
    return getDefaultMetrics()
  }

  // Calculate based on data characteristics
  const columnCount = Object.keys(data[0]).length
  const rowCount = data.length
  const dataTypes = identifyDataTypes(data)
  const uniqueValues = calculateUniqueValues(data)
  const dataVariance = calculateVariance(data)
  const missingDataPercent = calculateMissingData(data)

  // Cognitive Load Score (0-100)
  // Based on: number of variables, data points, complexity, and missing data
  const baseLoad = Math.min(
    100,
    (columnCount * 2) + // Each column adds 2 points
    Math.log(rowCount + 1) * 3 + // Logarithmic scale for row count
    (dataTypes.size * 5) + // Data type variety adds 5 per type
    (missingDataPercent * 0.5) // Missing data adds complexity
  )

  // Effort Score (1-10)
  // Higher complexity and more variables = more effort
  const effortScore = Math.min(
    10,
    Math.ceil((columnCount / 10) * 5 + (uniqueValues / (rowCount + 1)) * 3)
  )

  // Complexity Index (1-100)
  // Measures relative complexity
  const complexityIndex = Math.min(
    100,
    columnCount * 5 +
    (dataVariance * 20) +
    (missingDataPercent * 2)
  )

  // Information Density
  // How much information per record
  const informationDensity = Math.round(
    (columnCount * uniqueValues / rowCount) * 100
  ) / 100

  // Processing Time Estimate (milliseconds per row)
  const processingTime = Math.round(
    (columnCount * dataVariance * 0.5) + (missingDataPercent * 10)
  )

  // Error Propensity (0-1 scale)
  // Higher = more likely to make errors when processing
  const errorPropensity = Math.min(
    1,
    (missingDataPercent / 100) + (dataVariance * 0.3)
  )

  return {
    cognitiveLoadScore: Math.round(baseLoad * 100) / 100,
    effortScore: Math.round(effortScore * 10) / 10,
    complexityIndex: Math.round(complexityIndex * 100) / 100,
    informationDensity,
    processingTimeMs: processingTime,
    errorPropensity: Math.round(errorPropensity * 100) / 100,
    // Legacy fields
    baseCognitiveLoad: Math.round(baseLoad * 100) / 100,
    processingTime,
  }
}

/**
 * Generate before/after comparison
 * Simulates improvement with optimization strategies
 */
export function generateBeforeAfterComparison(
  beforeData: any[],
  optimizationFactor: number = 0.35 // 35% improvement
): BeforeAfterComparison {
  const before = calculateCognitiveMetrics(beforeData)

  // Create optimized scenario
  const after: CognitiveMetrics = {
    cognitiveLoadScore: before.cognitiveLoadScore * (1 - optimizationFactor),
    effortScore: before.effortScore * (1 - optimizationFactor * 0.8),
    complexityIndex: before.complexityIndex * (1 - optimizationFactor),
    informationDensity: before.informationDensity * (1 - optimizationFactor * 0.5),
    processingTimeMs: before.processingTimeMs * (1 - optimizationFactor * 0.6),
    errorPropensity: before.errorPropensity * (1 - optimizationFactor),
    // Legacy fields
    baseCognitiveLoad: before.cognitiveLoadScore * (1 - optimizationFactor),
    processingTime: Math.round(before.processingTimeMs * (1 - optimizationFactor * 0.6)),
  }

  const cognitiveLoadReduction = Math.round(
    ((before.cognitiveLoadScore - after.cognitiveLoadScore) / before.cognitiveLoadScore) * 100
  )

  const effortImprovement = Math.round(
    ((before.effortScore - after.effortScore) / before.effortScore) * 100
  )

  const processingTimeReduction = Math.round(
    ((before.processingTimeMs - after.processingTimeMs) / before.processingTimeMs) * 100
  )

  const overallImprovementPercent = Math.round(
    (cognitiveLoadReduction + effortImprovement + processingTimeReduction) / 3
  )

  return {
    before,
    after,
    improvement: {
      cognitiveLoadReduction,
      effortImprovement,
      processingTimeReduction,
      overallImprovementPercent,
    },
  }
}

// Helper functions
function identifyDataTypes(data: any[]): Set<string> {
  const types = new Set<string>()
  const sampleRow = data[0]

  Object.values(sampleRow).forEach(value => {
    if (typeof value === 'number') types.add('number')
    else if (typeof value === 'boolean') types.add('boolean')
    else if (typeof value === 'string') types.add('string')
    else types.add('other')
  })

  return types
}

function calculateUniqueValues(data: any[]): number {
  let totalUnique = 0
  const keys = Object.keys(data[0] || {})

  keys.forEach(key => {
    const uniqueSet = new Set(data.map(d => d[key]))
    totalUnique += uniqueSet.size
  })

  return totalUnique
}

function calculateVariance(data: any[]): number {
  let totalVariance = 0
  let numericColumns = 0
  const keys = Object.keys(data[0] || {})

  keys.forEach(key => {
    const values = data.map(d => d[key]).filter(v => typeof v === 'number')
    if (values.length > 0) {
      const mean = values.reduce((a, b) => a + b, 0) / values.length
      const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length
      totalVariance += Math.sqrt(variance)
      numericColumns++
    }
  })

  return numericColumns > 0 ? totalVariance / numericColumns / 1000 : 0
}

function calculateMissingData(data: any[]): number {
  let missingCount = 0
  let totalCells = 0

  data.forEach(row => {
    Object.values(row).forEach(value => {
      totalCells++
      if (value === null || value === undefined || value === '') {
        missingCount++
      }
    })
  })

  return totalCells > 0 ? (missingCount / totalCells) * 100 : 0
}

function getDefaultMetrics(): CognitiveMetrics {
  return {
    baseCognitiveLoad: 0,
    effortScore: 0,
    complexityIndex: 0,
    informationDensity: 0,
    processingTime: 0,
    errorPropensity: 0,
  }
}
