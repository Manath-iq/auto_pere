import { scrollFrames } from './scrollFrames'
import { useLayoutEffect, type RefObject } from 'react'

export function useScrollVideo(scene: RefObject<HTMLElement | null>, enabled: boolean, fail: () => void) {
  useLayoutEffect(() => {
    const host = scene.current
    const video = host?.querySelector('video')
    if (!host || !enabled) return
    const canvas = host.querySelector('canvas')
    const frames = canvas && scrollFrames(canvas, fail)
    const opening = host.querySelector<HTMLElement>('.opening')!
    let target = 0
    const fps = 24
    // Finish the current decode first. fastSeek can land several frames away.
    function seek() {
      if (frames) return frames.seek(target)
      if (!video || video.seeking || video.readyState < 1 || !Number.isFinite(video.duration)) return
      const last = Math.max(0, Math.round(video.duration * fps) - 1)
      const time = Math.round(target * last) / fps
      if (Math.abs(video.currentTime - time) > 0.5 / fps) video.currentTime = time
    }
    const render = () => {
      const {top, height} = host.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -top / (height - opening.offsetHeight)))
      target = Math.min(1, progress / .9)
      opening.inert = progress > .15
      host.style.setProperty('--exit', String(Math.min(1, progress / .18)))
      host.style.setProperty('--end', String(Math.max(0, (progress - .68) / .32)))
      seek()
    }
    const timer = video && window.setTimeout(() => {
      if (video.readyState < 2) fail()
    }, 9000)
    const resize = new ResizeObserver(render)
    resize.observe(host)
    window.addEventListener('scroll', render, {passive:true})
    window.addEventListener('pageshow', render)
    video?.addEventListener('loadedmetadata', seek)
    video?.addEventListener('seeked', seek)
    video?.addEventListener('loadeddata', seek)
    video?.addEventListener('canplay', seek)
    render()
    return () => {
      if (timer) clearTimeout(timer)
      frames?.dispose()
      resize.disconnect()
      window.removeEventListener('scroll', render)
      window.removeEventListener('pageshow', render)
      video?.removeEventListener('loadedmetadata', seek)
      video?.removeEventListener('seeked', seek)
      video?.removeEventListener('loadeddata', seek)
      video?.removeEventListener('canplay', seek)
      opening.inert = false
      host.style.removeProperty('--exit')
      host.style.removeProperty('--end')
    }
  }, [enabled, scene, fail])
}
