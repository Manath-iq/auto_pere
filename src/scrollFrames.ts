import { media } from './config'

// 190 frames from mobile.mp4, ten per WebP sheet, row-major in two columns.
export function scrollFrames(canvas: HTMLCanvasElement, fail: () => void) {
  const ctx = canvas.getContext('2d')
  const {width, height} = canvas
  const sheets = new Map<number, HTMLImageElement>()
  let target = -1
  let drawn = -1

  function paint() {
    const img = sheets.get(Math.floor(target / 10))
    if (!ctx || !img?.naturalWidth || drawn === target) return
    const x = target % 2 * width
    const y = Math.floor(target % 10 / 2) * height
    ctx.drawImage(img, x, y, width, height, 0, 0, width, height)
    drawn = target
  }

  function load(index:number) {
    if (index < 0 || index > 18 || sheets.has(index)) return
    const img = new Image()
    sheets.set(index, img)
    img.onload = paint
    img.onerror = () => {
      sheets.delete(index)
      if (index === Math.floor(target / 10)) fail()
    }
    img.src = media+'hero/frames/'+index+'.webp'
  }

  function release(index:number) {
    const img = sheets.get(index)!
    img.onload = img.onerror = null
    sheets.delete(index)
  }

  return {
    seek(progress:number) {
      if (!ctx) return fail()
      target = Math.round(progress * 189)
      const index = Math.floor(target / 10)
      // Keep at most three sheets for fast reversals without retaining the whole film.
      for (const key of sheets.keys()) if (Math.abs(key - index) > 1) release(key)
      load(index)
      paint()
      load(index + 1)
      load(index - 1)
    },
    dispose() {
      for (const key of sheets.keys()) release(key)
    },
  }
}
