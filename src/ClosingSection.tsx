import { media } from './config'

export default function ClosingSection({book}: {book:()=>void}) {
  return <footer id="contact">
    <img src={media+'detail/rear.webp'} alt="" loading="lazy"/>
    <div>
      <h2>Запись в ателье</h2>
      <button className="line" onClick={book}>Обсудить автомобиль ↗</button>
    </div>
    <a href="#home">Наверх ↑</a>
  </footer>
}
