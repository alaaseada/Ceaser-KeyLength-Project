'use client'

import { useState } from 'react'
import { FileUploader, ResultCard } from '../components'
import { toast } from 'sonner'

// This component is responsible for handling the encoding process of the Ceaser Cipher.
// It allows users to upload a text file, enter a key length, sends the content to the backend for analysis, and displays the results,
// including the encoded text and key length. It also handles saving the encoded text to a file and provides feedback
// to the user through toast notifications.
export default function Encoder() {
  // State to hold the key length entered by the user and the result of the encoding process, which includes the encoded text.
  const [keyLength, setKeyLength] = useState('')
  // State to hold the result of the encoding process, which includes the encoded text.
  const [result, setResult] = useState<{
    encoded_text: string
  } | null>(null)

  // A function to handle file selection, read the content of the file, and trigger the encoding process.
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

  // A function to send the text to the backend API for encoding, receive the results, and save the encoded text to a file.
  const encodeText = async (text: string) => {
    // Sending a POST request to the '/api/analyze' endpoint with the text to be encoded, the action 'encode', and the key length entered by the user.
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
    // Parsing the JSON response from the backend, which includes the encoded text.
    const data = await response.json()
    // Updating the state with the results received from the backend.
    setResult(data)
    // Sending another POST request to the '/api/savetofile' endpoint to save the encoded text to a file, with a filename that includes "encoded_text" and the key length.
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
    // Checking if the file save was successful and showing a success or error toast message accordingly.
    if (saveResponse.ok) {
      const saveData = await saveResponse.json()
      toast.success(saveData.message)
    } else {
      toast.error('Error saving file. Please try again.')
    }
  }

  // The main return statement that renders the UI, including the FileUploader component for uploading the file and the ResultCard component
  // for displaying the results of the encoding process. The ResultCard is only rendered if there are results available in the state.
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
