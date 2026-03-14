import { NextResponse } from 'next/server'

/**
 * Handles POST requests to generate a downloadable text file response.
 *
 * Expects a JSON body containing `filename` and `text` properties.
 * Responds with the provided text as plain text, and sets headers to prompt
 * the client to download the file with the specified filename.
 *
 * @param req - The incoming HTTP request object.
 * @returns A NextResponse object containing the text as a downloadable file.
 */
export const POST = async (req: Request) => {
  const { filename, text } = await req.json()

  return new NextResponse(text, {
    headers: {
      'Content-Type': 'text/plain',
      'Content-Disposition': `attachment; filename="${filename}.txt"`,
    },
  })
}
