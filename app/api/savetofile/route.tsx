import { writeFile } from 'fs/promises'
import { NextResponse } from 'next/server'
import path from 'path'

export async function POST(req: Request) {
  const { filename, text } = await req.json()

  const filePath = path.join(process.cwd(), 'data', `${filename}.txt`)

  await writeFile(filePath, text + '\n', 'utf-8')

  return NextResponse.json({ message: 'File written successfully' })
}
