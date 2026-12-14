import Icon from './Icon'
import { createRoot } from 'react-dom/client'
import { useRef, useState, useSyncExternalStore } from 'react'
import HeroExperience from './HeroExperience'
import PerformanceStatement from './PerformanceStatement'
import ClosingSection from './ClosingSection'
import PriceList from './PriceList'
import { classes, prices } from './prices'
import { media, services, tel, phone, maps, hours } from './config'
import './style.css'

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (fn:()=>void) => {
  motion.addEventListener('change',fn)
  return () => motion.removeEventListener('change',fn)
}

function App() {
  const reduced = useSyncExternalStore(subscribe, () => motion.matches)
  const menu = useRef<HTMLDialogElement>(null)
  const booking = useRef<HTMLDialogElement>(null)
  const [service, setService] = useState('')
  const [model, setModel] = useState('')
  const [index, setIndex] = useState(0)
  const options = [...services, {name:'Керамика'}, ...prices.filter(p=>p.values[index])]
  const car = model.trim() || (prices.some(p=>p.name===service) ? classes[index] : '')
  const message = 'Здравствуйте! Хочу записаться в МойДетейл. ' +
    (service ? 'Интересует услуга «'+service+'». ' : 'Нужна консультация. ') +
    (car ? 'Автомобиль — '+car+'. ' : '') +
    'Подскажите стоимость и ближайшее свободное время.'
  const draft = encodeURIComponent(message)
  const book = (name = '') => {
    setService(name)
    booking.current?.showModal()
  }
  return <>
    <header>
      <button className="menu" onClick={()=>menu.current?.showModal()}><i/>Меню</button>
      <a className="logo" href="#home" aria-label="МойДетейл, наверх">Мой<span>Детейл</span></a>
      <button className="line" onClick={()=>book()}>Записаться <Icon/></button>
    </header>
    <main>
      <HeroExperience reduced={reduced}/>
      <section id="studio">
        <img src={media+'detail/leather.webp'} alt="Чистка перфорированной кожи"/>
        <div>
          <h2>МойДетейл</h2>
          <p>Мы на Южной, 5В, в здании «Крепость». Пока автомобиль на мойке, можно выпить кофе и поработать в зоне ожидания с Wi-Fi.</p>
          <a className="line" href={maps} target="_blank" rel="noreferrer">Показать на карте <Icon/></a>
          <a className="line" href={maps+'reviews/'}><Icon name="star"/> 5,0 · Хорошее место 2026</a>
        </div>
      </section>
      <PriceList index={index} change={setIndex} book={book}/>
      <section id="services" aria-label="Детейлинг">
        {services.map(({name,text,photo})=>
          <article key={photo}>
            <div><h2>{name}</h2><p>{text}</p>
              <button className="line" onClick={()=>book(name)}>Узнать стоимость <Icon/></button>
            </div>
            <div className="shot"><img loading="lazy" src={media+'detail/'+photo+'.webp'} alt=""/></div>
          </article>)}
      </section>
      <PerformanceStatement reduced={reduced}/>
    </main>
    <ClosingSection book={()=>book()}/>
    <dialog ref={menu} aria-label="Меню" onClick={e=>{if(e.target===e.currentTarget) menu.current?.close()}}>
      <button className="close" aria-label="Закрыть" onClick={()=>menu.current?.close()}><Icon name="close"/></button>
      <nav onClick={()=>menu.current?.close()}>
        <a href="#home">Главная</a><a href="#studio">Студия</a>
        <a href="#prices">Цены на мойку</a><a href="#services">Детейлинг</a><a href="#contact">Контакты</a>
      </nav>
    </dialog>
    <dialog ref={booking} aria-labelledby="book">
      <button className="close" aria-label="Закрыть" onClick={()=>booking.current?.close()}><Icon name="close"/></button>
      <h2 id="book">Запись</h2>
      <label>Автомобиль<input value={model} placeholder="Марка и модель" onChange={e=>setModel(e.target.value)}/></label>
      <label>Услуга<select value={service} onChange={e=>setService(e.target.value)}>
        <option value="">Нужна консультация</option>
        {options.map(s=><option key={s.name}>{s.name}</option>)}
      </select></label>
      <p>Выберите мессенджер и отправьте сообщение. Администратор подтвердит время и стоимость.</p>
      <div className="channels">
        <a className="line" href={'https://wa.me/79303778888?text='+draft} target="_blank" rel="noreferrer">WhatsApp <Icon/></a>
        <a className="line" href={'https://t.me/detailingwashnk?text='+draft} target="_blank" rel="noreferrer">Telegram <Icon/></a>
      </div>
      <a className="call" href={tel}>{phone}</a>
      <small>{hours}</small>
    </dialog>
    <div className="progress"/>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
