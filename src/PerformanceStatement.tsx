import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { media } from './config'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ignoreMobileResize:true})

export default function PerformanceStatement({reduced}: {reduced:boolean}) {
  const section = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (reduced) return
    const host = section.current!
    const stage = host.querySelector<HTMLElement>('.runway')!
    const cars = Array.from(stage.querySelectorAll('img'))
    // A single, absolute position per car also works after resize and reverse scroll.
    const draw = (progress:number) => {
      const clearance = Math.abs(progress - .5)
      stage.style.setProperty('--title-opacity', String(Math.min(1, Math.max(0, (clearance - .26) / .12))))
      cars.forEach((car,i) => {
        const shift = [.055, 0, -.055][i] * Math.sin(Math.PI * progress)
        const y = stage.clientHeight - (stage.clientHeight + car.offsetHeight) * (progress + shift)
        car.style.transform = 'translate3d(0,'+y+'px,0)'
      })
    }
    ScrollTrigger.create({
      trigger:host, start:'top top', end:'bottom bottom',
      onUpdate:self => draw(self.progress), onRefresh:self => draw(self.progress),
    })
    return () => {
      stage.style.removeProperty('--title-opacity')
      cars.forEach(car => car.style.removeProperty('transform'))
    }
  }, {scope:section, dependencies:[reduced], revertOnUpdate:true})
  return <section ref={section} className="pass" aria-label="Завершение работ">
    <div className="runway">
      <h2>Финальный<br/>осмотр</h2>
      {['black','red','graphite'].map(color => <img key={color} alt="" width="1024" height="1536" src={media+'statement/'+color+'.webp'}/>)}
    </div>
  </section>
}
