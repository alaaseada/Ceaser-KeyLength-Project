'use client'
import { useState } from 'react'

interface FileUploaderProps {
  onFileSelect?: (file: File) => void
  placeholder: string
  accept?: string
}
// This component is used to upload files for the Ceaser Cipher and Kasiski examination.
// It supports both drag-and-drop and click-to-upload functionality.
const FileUploader: React.FC<FileUploaderProps> = ({
  onFileSelect,
  placeholder,
  accept = '*',
}) => {
  const [fileName, setFileName] = useState<string>('')
  const [isDragging, setIsDragging] = useState(false)

  // A function to handle file selection, update the file name state, and call the onFileSelect callback if provided.
  const handleFileChange = (file: File) => {
    setFileName(file.name)
    onFileSelect?.(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileChange(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFileChange(file)
    }
  }

  // The main return statement that renders the FileUploader component, which includes a drag-and-drop area and a hidden file input.
  // The component also displays the name of the selected file and changes its appearance when a file is being dragged over it.
  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition ${
        isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        id="file-input"
        className="hidden"
        accept={accept}
        onChange={handleInputChange}
      />
      <label htmlFor="file-input" className="cursor-pointer block">
        <p className="text-gray-600 mb-2">
          Drag and drop a file here to <strong>{placeholder}</strong> or click
          to select
        </p>
        {fileName && <p className="text-green-600 font-semibold">{fileName}</p>}
      </label>
    </div>
  )
}

export default FileUploader
