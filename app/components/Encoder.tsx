'use client'

import { useState } from 'react'
import { FileUploader, ResultCard } from '../components'
import { toast } from 'sonner'
import { downloadResponseBlob } from '@/lib/downloadFile'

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

  const handleKeyValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (
      value === '' ||
      (/^\d+$/.test(value) && parseInt(value) >= 0 && parseInt(value) <= 25)
    ) {
      setKeyLength(value)
    } else {
      toast.error(
        'Please enter a valid integer between 0 and 25 for key length.',
      )
    }
  }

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
      if (!content) {
        toast.error('Selected file is empty.')
        return
      }
      if (content.length < 20) {
        toast.warning(
          'Using this file in the decoder might not provide accurate results. The decoder requires at least 20 characters to analyze letter frequency effectively.',
        )
      }
      await encodeText(content, parseInt(keyLength))
    } catch (error) {
      toast.error('Error reading file. Please try again.')
    }
  }

  // A function to send the text to the backend API for encoding, receive the results, and save the encoded text to a file.
  /**
   * Encodes text using Caesar cipher with the specified key length.
   *
   * @param text - The plain text to be encoded
   * @param keyLength - The key length to use for encoding
   * @returns Promise<void>
   *
   * @description
   * This function performs the following steps:
   * 1. Sends a POST request to '/api/analyze' endpoint with the text and 'encode' action
   * 2. Parses the JSON response containing encoded text
   * 3. Updates component state with the encoded results
   * 4. Sends a POST request to '/api/savetofile' endpoint to download the encoded text as a text file
   *
   * @example
   * await encodeText("Hello, World!", 5); // Encodes and downloads the result
   */
  const encodeText = async (text: string, keyLength: number) => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        action: 'encode',
        keyLength,
      }),
    })
    const data = await response.json()
    setResult(data)

    const downloadResponse = await fetch('/api/savetofile', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: data.encoded_text,
        filename: `encoded_msg_kl_${keyLength}`,
      }),
    })
    await downloadResponseBlob(
      downloadResponse,
      `encoded_msg_kl_${keyLength}.txt`,
    )
  }

  return (
    <div>
      <>
        <input
          id="keylength"
          type="number"
          value={keyLength}
          onChange={handleKeyValueChange}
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
