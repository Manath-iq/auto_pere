import { createRoot } from 'react-dom/client'
import { useRef, useState, useSyncExternalStore } from 'react'
import HeroExperience from './HeroExperience'
import PerformanceStatement from './PerformanceStatement'
import ClosingSection from './ClosingSection'
import { media, services } from './config'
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
  const [status, setStatus] = useState('')
  const message = 'Здравствуйте! Хочу записать ' + model.trim() + ' на детейлинг. ' +
    (service ? 'Интересует услуга «'+service+'». ' : 'Нужна консультация. ') +
    'Подскажите стоимость и ближайшее свободное время.'
  const book = (name = '') => {
    setService(name)
    setStatus('')
    booking.current?.showModal()
  }
  return <>
    <header>
      <button className="menu" onClick={()=>menu.current?.showModal()}><i/>Меню</button>
      <a className="logo" href="#home" aria-label="Noir Auto, наверх">
        <svg viewBox="0 0 64 30" width="48" height="24" fill="currentColor" aria-hidden="true">
          <path d="M1 28 20 2h7L8 28zm11 0L29 5l15 20h-8l-7-10-10 13zm19-26h8l19 26h-8zm12 0h8l12 16v10z"/>
        </svg>NOIR AUTO
      </a>
      <button className="line" onClick={()=>book()}>Записаться ↗</button>
    </header>
    <main>
      <HeroExperience reduced={reduced}/>
      <section id="studio">
        <img src={media+'detail/leather.webp'} alt="Чистка перфорированной кожи"/>
        <div>
          <h2>Осмотр <br/>в студии</h2>
          <p>Под разными углами света хорошо видно, где лак потускнел, а где остались глубокие царапины. Вместе осматриваем кузов и салон, обсуждаем, что можно исправить, и согласуем стоимость до начала работ.</p>
          <a className="line" href="#services">Услуги ателье ↓</a>
        </div>
      </section>
      <section id="services" aria-label="Услуги ателье">
        {services.map(({name,text,photo})=>
          <article key={photo}>
            <div><h2>{name}</h2><p>{text}</p>
              <button className="line" onClick={()=>book(name)}>Узнать стоимость ↗</button>
            </div>
            <div className="shot"><img loading="lazy" src={media+'detail/'+photo+'.webp'} alt=""/></div>
          </article>)}
      </section>
      <PerformanceStatement reduced={reduced}/>
    </main>
    <ClosingSection book={()=>book()}/>
    <dialog ref={menu} aria-label="Меню" onClick={e=>{if(e.target===e.currentTarget) menu.current?.close()}}>
      <button className="close" aria-label="Закрыть" onClick={()=>menu.current?.close()}>×</button>
      <nav onClick={()=>menu.current?.close()}>
        <a href="#home">Главная</a><a href="#studio">Студия</a>
        <a href="#services">Услуги</a><a href="#contact">Запись</a>
      </nav>
    </dialog>
    <dialog ref={booking} aria-labelledby="book">
      <button className="close" aria-label="Закрыть" onClick={()=>booking.current?.close()}>×</button>
      <h2 id="book">Запись в ателье</h2>
      <form onSubmit={async e=>{
        e.preventDefault()
        try {
          await navigator.clipboard.writeText(message)
          setStatus('Текст скопирован. Заявка не отправлена.')
        } catch {setStatus('Выделите и скопируйте текст выше.')}
      }}>
        <label>Автомобиль<input value={model} placeholder="Марка и модель" required pattern=".*\S.*" onChange={e=>{setModel(e.target.value); setStatus('')}}/></label>
        <label>Услуга<select value={service} onChange={e=>{setService(e.target.value); setStatus('')}}>
          <option value="">Нужна консультация</option>
          {services.map(s=><option key={s.name}>{s.name}</option>)}
        </select></label>
        <p>{model.trim() ? message : 'Подготовьте сообщение для мастера. Отправка из этой версии сайта пока недоступна.'}</p>
        <button className="line">Скопировать сообщение</button>
        <small role="status">{status}</small>
      </form>
    </dialog>
    <div className="progress"/>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
