import { useCallback, useRef, useState } from 'react'
import { media } from './config'
import { useScrollVideo } from './useScrollVideo'

export default function HeroExperience({ reduced }: {reduced:boolean}) {
  const scene = useRef<HTMLElement>(null)
  const [frames, setFrames] = useState(() =>
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => frames ? setFailed(true) : setFrames(true), [frames])
  const enabled = !failed && !reduced
  useScrollVideo(scene, enabled, fail)
  const [source] = useState(() => media + 'hero/' + (innerWidth < 768 ? 'mobile' : 'desktop') + '.mp4')
  return <section ref={scene} className={enabled ? 'scene moving' : 'scene'}>
    <div className="stage">
      <div className="film">
        <img src={media+'hero/first.webp'} alt="" fetchPriority="high"/>
        {enabled && (frames ? <canvas width="960" height="540" aria-hidden="true"/> :
          <video aria-hidden="true" muted playsInline preload="auto" src={source}
          poster={media+'hero/first.webp'} onError={fail}/>)}
      </div>
      <div className="opening">
        <h1>Детейлинг<br/>и автомойка</h1>
        <a href="#studio">Нижнекамск, Южная, 5В<br/>Ежедневно с 8:00 до 22:00
          <svg width="20" height="32" viewBox="0 0 20 32" fill="none" stroke="currentColor" aria-hidden="true"><path d="M10 1v28m-6-7 6 7 6-7"/></svg>
        </a>
      </div>
      {enabled && <h2 className="inside">МойДетейл<br/>на Южной</h2>}
    </div>
  </section>
}
