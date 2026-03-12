'use client'
import { useState } from 'react'

interface FileUploaderProps {
  onFileSelect?: (file: File) => void
  placeholder: string
  accept?: string
}

/**
 * FileUploader component for handling file selection via click or drag-and-drop.
 *
 * @component
 *
 * @param {FileUploaderProps} props - The component props
 * @param {(file: File) => void} [props.onFileSelect] - Callback function triggered when a file is selected
 * @param {string} props.placeholder - Placeholder text describing the file upload action
 * @param {string} [props.accept='*'] - Accepted file types (MIME types or file extensions)
 * @returns {React.ReactElement} The rendered file uploader component
 */

const FileUploader: React.FC<FileUploaderProps> = ({
  onFileSelect,
  placeholder,
  accept = '*',
}) => {
  const [fileName, setFileName] = useState<string>('')
  const [isDragging, setIsDragging] = useState(false)

  /**
   * Handles file selection and updates the component state.
   *
   * @function handleFileChange
   * @param {File} file - The selected file object
   * @returns {void}
   */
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
