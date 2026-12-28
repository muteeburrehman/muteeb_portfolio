import type { SampleForm } from '../data/taxDemo'

/** Draws a fictional form as a photo the AI can read. */
export function drawSampleForm(form: SampleForm): Promise<Blob> {
  const canvas = document.createElement('canvas')
  // Three quarters of the drawing size: a smaller upload that is still easy to read.
  canvas.width = 1200
  canvas.height = 780
  const g = canvas.getContext('2d')!
  g.scale(0.75, 0.75)
  const text = (value: string, x: number, y: number, font: string, color: string) => {
    g.font = font
    g.fillStyle = color
    g.fillText(value, x, y)
  }
  g.fillStyle = '#fff'
  g.fillRect(0, 0, 1600, 1040)
  g.strokeStyle = form.color
  g.lineWidth = 5
  g.strokeRect(30, 30, 1540, 980)
  text(`Form ${form.id}  ${form.name}`, 60, 110, '700 50px Arial, sans-serif', form.color)
  text('Tax year', 1330, 80, '400 24px Arial, sans-serif', '#222')
  text('2026', 1330, 145, '700 64px Arial, sans-serif', '#222')

  let x = 60
  let y = 190
  g.lineWidth = 2
  g.strokeStyle = '#8a8a8a'
  for (const [label, value, wide] of form.cells) {
    const width = wide ? 1480 : 730
    g.strokeRect(x, y, width, 150)
    text(label, x + 16, y + 38, '400 25px Arial, sans-serif', '#555')
    text(value, x + 18, y + 112, '400 44px "Courier New", monospace', '#14145a')
    if (wide || x > 60) {
      x = 60
      y += 170
    } else x = 810
  }
  g.save()
  g.globalAlpha = 0.12
  g.translate(800, 560)
  g.rotate(-0.3)
  text('SAMPLE', -300, 40, '800 170px Arial, sans-serif', '#c8202a')
  g.restore()
  text('FICTIONAL TEST DOCUMENT. Not a real tax form. All names and numbers are invented.', 60, 980, '700 24px Arial, sans-serif', '#a3262d')
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('no image'))), 'image/jpeg', 0.85),
  )
}
