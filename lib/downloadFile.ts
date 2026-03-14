/**
 * Downloads a file from a fetch Response object.
 *
 * @param response - Fetch response containing the file
 * @param filename - Name of the file to download
 */
export const downloadResponseBlob = async (
  response: Response,
  filename: string,
) => {
  const blob = await response.blob()

  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = filename

  document.body.appendChild(a)
  a.click()

  a.remove()
  URL.revokeObjectURL(url)
}
