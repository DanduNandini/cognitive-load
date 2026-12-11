'use client'

import { useState, useCallback } from 'react'
import { Upload, File, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  onDataParse: (data: any[]) => void
}

export function FileUpload({ onFileSelect, onDataParse }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = useCallback(async (selectedFile: File) => {
    setError(null)
    setLoading(true)

    try {
      if (!selectedFile.name.match(/\.(csv|json)$/i)) {
        throw new Error('Please upload a CSV or JSON file')
      }

      setFile(selectedFile)
      onFileSelect(selectedFile)

      const fileContent = await selectedFile.text()

      let parsedData: any[]
      if (selectedFile.name.endsWith('.csv')) {
        parsedData = parseCSV(fileContent)
      } else {
        parsedData = JSON.parse(fileContent)
        if (!Array.isArray(parsedData)) {
          throw new Error('JSON must contain an array of objects')
        }
      }

      onDataParse(parsedData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse file')
      setFile(null)
    } finally {
      setLoading(false)
    }
  }, [onFileSelect, onDataParse])

  const parseCSV = (csvContent: string): any[] => {
    const lines = csvContent.trim().split('\n')
    if (lines.length < 2) throw new Error('CSV must have headers and data')

    const headers = lines[0].split(',').map(h => h.trim())
    const data = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim())
      const obj: any = {}
      headers.forEach((header, index) => {
        const value = values[index]
        obj[header] = isNaN(Number(value)) ? value : Number(value)
      })
      return obj
    })

    return data
  }

  return (
    <Card className="p-6 border-2 border-dashed border-primary/30 hover:border-primary/50 transition-colors">
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="relative w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
          <Upload className="w-8 h-8 text-primary" />
        </div>

        <div className="text-center">
          <h3 className="font-semibold text-lg text-foreground">Upload Dataset</h3>
          <p className="text-sm text-muted-foreground mt-1">
            CSV or JSON format • Max 10MB
          </p>
        </div>

        <input
          type="file"
          accept=".csv,.json"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="hidden"
          id="file-input"
          disabled={loading}
        />

        <label htmlFor="file-input" className="w-full">
          <Button
            asChild
            variant="default"
            className="w-full cursor-pointer"
            disabled={loading}
          >
            <span>{loading ? 'Processing...' : 'Choose File'}</span>
          </Button>
        </label>

        {file && (
          <div className="w-full mt-4 p-3 bg-accent/10 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <File className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-foreground">{file.name}</span>
            </div>
            <button
              onClick={() => setFile(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="w-full p-3 bg-destructive/10 rounded-lg text-sm text-destructive">
            {error}
          </div>
        )}
      </div>
    </Card>
  )
}
