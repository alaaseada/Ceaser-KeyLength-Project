'use client'
import { useState } from 'react'
import { FileUploader } from './component/FileUploader'

export default function Home() {
  const [result, setResult] = useState<{
    key_length: number
    highest_corr: number
    decoded_text: string
  } | null>(null)
  const handleFileSelect = async (file: File) => {
    if (!file || file.type !== 'text/plain') {
      setResult(null)
      alert('Please select a valid text file.')
      return
    }
    try {
      const content = await file.text()
      if (content) {
        await analyzeText(content)
      }
    } catch (error) {
      console.error('Error reading file:', error)
    }
  }

  const analyzeText = async (text: string) => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    })
    const data = await response.json()
    setResult(data)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>Ceaser Key Length Project</h1>
        <FileUploader onFileSelect={handleFileSelect} />
        <div className="text-gray-600 mb-2">
          {result && (
            <div>
              <p>
                <strong>Key Length: </strong>
                {result.key_length}
              </p>
              <p>
                <strong>Highest Correlation: </strong>
                {result.highest_corr}
              </p>
              <p>
                <strong>Decoded Text: </strong>
              </p>
              <p>{result.decoded_text}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
