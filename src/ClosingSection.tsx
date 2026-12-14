import Icon from './Icon'
import { media, maps, phone, tel, hours } from './config'

export default function ClosingSection({book}: {book:()=>void}) {
  return <footer id="contact">
    <img src={media+'detail/rear.webp'} alt="" loading="lazy"/>
    <div>
      <h2><a href={tel}>{phone}</a></h2>
      <a className="address" href={maps} target="_blank" rel="noreferrer">Нижнекамск, Южная, 5В <Icon/></a>
      {hours}
      <button className="line" onClick={book}>Записаться в МойДетейл <Icon/></button>
    </div>
    <div className="social">
      <a href="https://t.me/detailingwash">Telegram</a>
      <a href="https://vk.ru/avto.moykaa">ВКонтакте</a>
      <a href={maps+'reviews/'}>Отзывы</a>
      <a href="#home">Наверх <Icon name="up"/></a>
    </div>
  </footer>
}
