'use client'

import { useState } from 'react'
import { FileUploader, ResultCard } from '../components'
import { toast } from 'sonner'

/**
 * Decoder component for decrypting Caesar cipher encrypted text.
 *
 * @component
 * @description
 * This component provides a file upload interface to decode Caesar cipher encrypted text files.
 * It manages the decoding process by sending files to the backend API, receiving decoded results,
 * and automatically saving the decoded text to a file.
 *
 * @returns {JSX.Element} A React component containing:
 * - FileUploader component for selecting text files
 * - ResultCard component displaying the decoded message, key length, and correlation score (when available)
 *
 * @example
 * // Usage in a parent component
 * <Decoder />
 *
 * @remarks
 * - The component uses React hooks (useState) for state management
 * - File uploads are validated to ensure text/plain file type
 * - Decoded results are automatically saved via the '/api/savetofile' endpoint
 * - User feedback is provided through toast notifications for success and error states
 * - State is reset when an invalid file is selected
 */
const Decoder = () => {
  const [result, setResult] = useState<{
    key_length: number
    highest_corr: number
    decoded_text: string
  } | null>(null)

  /**
   * Handles file selection and decoding of text files.
   *
   * @param {File} file - The file object to be processed. Must be a valid text file.
   * @returns {Promise<void>} A promise that resolves when the file is processed.
   *
   * @remarks
   * This function validates that the selected file is a plain text file (text/plain type).
   * If validation passes, it reads the file content and initiates the decoding process.
   *
   * @throws Displays error toasts if:
   * - The file is invalid or not a text/plain type
   * - An error occurs while reading the file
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
        await decodeText(content)
      }
    } catch (error) {
      toast.error('Error reading file. Please try again.')
    }
  }

  // A function to send the text to the backend API for decoding, receive the results, and save the decoded text to a file.
  /**
   * Decodes encrypted text using the backend API and saves the decoded result to a file.
   *
   * @param text - The encrypted text to be decoded
   * @returns Promise<void>
   *
   * @description
   * This function performs the following steps:
   * 1. Sends a POST request to '/api/analyze' endpoint with the text and 'decode' action
   * 2. Parses the JSON response containing decoded text, key length, and correlation data
   * 3. Updates component state with the decoded results
   * 4. Sends a POST request to '/api/savetofile' endpoint to persist the decoded text
   * 5. Displays a success toast notification if the file save succeeds, or an error toast if it fails
   *
   * @throws Will display an error toast message if the file save request fails
   *
   * @example
   * await decodeText("KHOOR ZRUOG"); // Decodes and saves the result
   */
  const decodeText = async (text: string) => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        action: 'decode',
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
        text: data.decoded_text,
        filename: `decoded_text`,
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
        <FileUploader placeholder="Decode" onFileSelect={handleFileSelect} />
        <div className="text-gray-600 mb-2">
          {result && (
            <ResultCard
              textLabel="Decoded Message"
              text={result.decoded_text}
              keyLength={result.key_length}
              highestCorrelation={result.highest_corr}
            />
          )}
        </div>
      </>
    </div>
  )
}

export default Decoder
