'use client'

import { useState } from 'react'
import { FileUploader, ResultCard } from '../components'
import { toast } from 'sonner'

/**
 * Encoder component for Caesar cipher encoding with variable key lengths.
 *
 * Manages the encoding workflow including:
 * - User input for key length specification
 * - File selection and validation
 * - Text encoding via API
 * - Result display and file export
 *
 * @component
 * @returns {JSX.Element} The encoder interface with input fields and result display
 */
const Encoder = () => {
  const [keyLength, setKeyLength] = useState('')
  const [result, setResult] = useState<{
    encoded_text: string
  } | null>(null)

  /**
   * Handles file selection and initiates the encoding process.
   *
   * Validates that the selected file is a plain text file, reads its content,
   * and passes it to the encoding function. Shows error toast if file validation fails.
   *
   * @async
   * @param {File} file - The file selected by the user
   * @returns {Promise<void>}
   * @throws Shows error toast if file is invalid or cannot be read
   */
  const handleFileSelect = async (file: File) => {
    if (!file || file.type !== 'text/plain') {
      setResult(null)
      toast.error('Please select a valid text file.')
      return
    }
    try {
      const content = await file.text()
      if (content) {
        await encodeText(content)
      }
    } catch (error) {
      toast.error('Error reading file. Please try again.')
    }
  }

  /**
   * Encodes text using Caesar cipher with the specified key length.
   *
   * Makes API request to encode the text, then automatically saves the encoded
   * result to a file via the savetofile endpoint. Displays success or error toast
   * based on the file save operation.
   *
   * @async
   * @param {string} text - The plain text to encode
   * @returns {Promise<void>}
   * @throws Shows error toast if file save operation fails
   */
  const encodeText = async (text: string) => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        action: 'encode',
        keylength: parseInt(keyLength),
      }),
    })
    const data = await response.json()
    setResult(data)

    const saveResponse = await fetch('/api/savetofile', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: data.encoded_text,
        filename: `encoded_text_kl_${keyLength}`,
      }),
    })
    if (saveResponse.ok) {
      const saveData = await saveResponse.json()
      toast.success(saveData.message)
    } else {
      toast.error('Error saving file. Please try again.')
    }
  }

  return (
    <div>
      <>
        <input
          id="keylength"
          type="number"
          value={keyLength}
          onChange={(e) => setKeyLength(e.target.value)}
          placeholder="Enter key length"
          required
          className="mb-4 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {keyLength && (
          <FileUploader onFileSelect={handleFileSelect} placeholder="Encode" />
        )}
        <div className="text-gray-600 mb-2">
          {result && (
            <ResultCard
              textLabel="Encoded Message"
              text={result.encoded_text}
              keyLength={parseInt(keyLength)}
            />
          )}
        </div>
      </>
    </div>
  )
}

export default Encoder
