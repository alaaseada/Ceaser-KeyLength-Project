import { writeFile } from 'fs/promises'
import { NextResponse } from 'next/server'
import path from 'path'

/**
 * Handles POST requests to save text content to a file.
 * @param req - The incoming HTTP request containing JSON payload
 * @param req.body.filename - The name of the file to save (without extension)
 * @param req.body.text - The text content to write to the file
 * @returns {Promise<NextResponse>} A JSON response indicating successful file write
 * @throws {Error} If file writing fails or JSON parsing fails
 */
export const POST = async (req: Request) => {
  const { filename, text } = await req.json()
  const filePath = path.join(process.cwd(), 'data', `${filename}.txt`)
  await writeFile(filePath, text + '\n', 'utf-8')
  return NextResponse.json({ message: 'File written successfully' })
}
