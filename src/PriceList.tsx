import Icon from './Icon'
import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { classes, prices } from './prices'
import { maps } from './config'

const descriptions = [
  'Моем кузов в одну фазу и промываем коврики. Без сушки.',
  'Двухфазная мойка, уборка пылесосом, влажная уборка салона и чистка стёкол.',
  'Весь комплекс Д2 и уборка багажника.',
  'Пять фаз мойки с очисткой от битума и частиц металла. Глубокая чистка дисков, уход за шинами и уплотнителями, кварцевое покрытие и уборка салона.',
]

export default function PriceList({index, change, book}: {
  index:number, change:(n:number)=>void, book:(name:string)=>void
}) {
  const section = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    // Expanding the price list shifts the scroll-driven cars below it.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])
  const row = ({name,values}:typeof prices[number], description?:string) => {
    const value = values[index]
    return value && <button className="rate" key={name} onClick={()=>book(name)}>
      <span>{name}{description && <small>{description}</small>}</span>
      <span>{value.toLocaleString('ru-RU')} ₽ <Icon/></span>
    </button>
  }
  return <section id="prices" ref={section}>
    <div>
      <h2>Автомойка</h2>
      <label>Класс автомобиля
        <select value={index} onChange={e=>change(Number(e.target.value))}>
          {classes.map((c,i)=><option key={c} value={i}>{c}</option>)}
        </select>
      </label>
      <a className="line" href={maps+'prices/'}>Прайс на Яндекс Картах <Icon/></a>
    </div>
    <div>
      {prices.slice(-4).map((item,i)=>row(item,descriptions[i]))}
      <details>
        <summary>Дополнительные услуги</summary>
        {prices.slice(0,-4).map(item=>row(item))}
      </details>
    </div>
  </section>
}
