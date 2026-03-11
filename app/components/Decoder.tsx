'use client'

import { useState } from 'react'
import { FileUploader, ResultCard } from '../components'
import { toast } from 'sonner'

// This component is responsible for handling the decoding process of the Ceaser Cipher.
// It allows users to upload a text file, sends the content to the backend for analysis, and displays the results,
// including the decoded text, key length, and highest correlation. It also handles saving the decoded text to a file and provides feedback
// to the user through toast notifications.
const Decoder = () => {
  // State to hold the result of the decoding process, including key length, highest correlation, and decoded text.
  const [result, setResult] = useState<{
    key_length: number
    highest_corr: number
    decoded_text: string
  } | null>(null)

  // A function to handle file selection, read the content of the file, and trigger the decoding process.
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
  const decodeText = async (text: string) => {
    // Sending a POST request to the '/api/analyze' endpoint with the text to be decoded and the action 'decode'.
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
    // Parsing the JSON response from the backend, which includes the decoded text, key length, and highest correlation.
    const data = await response.json()
    // Updating the state with the results received from the backend.
    setResult(data)
    // Sending another POST request to the '/api/savetofile' endpoint to save the decoded text to a file, with a filename that includes "decoded_text".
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
    // Checking if the file save was successful and showing a success or error toast message accordingly.
    if (saveResponse.ok) {
      const saveData = await saveResponse.json()
      toast.success(saveData.message)
    } else {
      toast.error('Error saving file. Please try again.')
    }
  }

  // The main return statement that renders the UI, including the FileUploader component for uploading the file and the ResultCard component
  // for displaying the results of the decoding process. The ResultCard is only rendered if there are results available in the state.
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
