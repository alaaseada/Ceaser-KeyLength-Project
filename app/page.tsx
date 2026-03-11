'use client'
import { useState } from 'react'
import { Decoder, Encoder } from './components'
import { Button } from '@/components/ui/button'

// The main component of the application that renders the UI and manages the state for showing either the encoder or decoder component
export default function Home() {
  // A state to control which component to show
  // null means no selection, true means encode, false means decode
  const [showEncoder, setShowEncoder] = useState<boolean | null>(null)

  // A function to handle button clicks and set the state "showEncoder" accordingly
  const handleButtonClick = (action: 'encode' | 'decode') => {
    setShowEncoder(action === 'encode')
  }

  // The main return statement that renders the UI
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-4 px-16 bg-white dark:bg-black md:items-center">
        <h1 className="text-center text-5xl">Ceaser Key Length Project</h1>
        <div className="flex py-14">
          {/* Button to switch to the encoder component */}
          <Button
            variant={showEncoder ? 'default' : 'secondary'}
            size={'lg'}
            className="mb-4 mx-3 text-sm"
            onClick={() => handleButtonClick('encode')}
          >
            Encode
          </Button>
          {/* Button to switch to the decoder component */}
          <Button
            variant={showEncoder === false ? 'default' : 'secondary'}
            size={'lg'}
            className="mb-4 mx-3 text-sm"
            onClick={() => handleButtonClick('decode')}
          >
            Decode
          </Button>
        </div>
        {/* Rendering the selected component Conditionally */}
        {showEncoder && <Encoder />}
        {showEncoder === false && <Decoder />}
      </main>
    </div>
  )
}
