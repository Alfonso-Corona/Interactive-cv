const FILE_NAME = 'Alfonso_Corona_CV_ES.pdf'

export async function downloadCv() {
  const [{ pdf }, { CvDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('../pdf/CvDocument'),
  ])

  const blob = await pdf(<CvDocument />).toBlob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = FILE_NAME
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
