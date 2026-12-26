import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contacts, masters, services, works } from '../data/content';

export function Services() {
  return (
    <section className="section">
      <h2>Услуги и цены</h2>
      <ul className="prices">
        {services.map((s) => (
          <li key={s.id}>
            <div><h3>{s.name}</h3><p>{s.note}, {s.minutes} мин</p></div>
            <span className="price">{s.price.toLocaleString('ru-RU')} ₽</span>
            <Link className="link" to={`/booking?service=${s.id}`}>Выбрать</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Masters() {
  return (
    <section className="section graphite">
      <h2>Мастера</h2>
      <div className="grid">
        {masters.map((m) => (
          <article key={m.id}>
            <div className="frame tall"><img src={m.image} alt={m.name} loading="lazy" /></div>
            <h3>{m.name}</h3>
            <p>{m.role}. {m.about}</p>
            <Link className="link" to={`/booking?master=${m.id}`}>Записаться к мастеру</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="section">
      <h2>Галерея работ</h2>
      <div className="grid">
        {works.map((w, i) => (
          <button key={w.title} className="frame" onClick={() => setActive(i)} aria-label={`Открыть: ${w.title}`}>
            <img src={w.image} alt={w.title} loading="lazy" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <img src={works[active].image} alt={works[active].title} />
          <button className="btn" autoFocus>Закрыть</button>
        </div>
      )}
    </section>
  );
}

export function Contacts() {
  return (
    <section className="section graphite">
      <h2>Контакты</h2>
      <address>
        <p>{contacts.address}</p>
        <p><a href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}>{contacts.phone}</a></p>
        <p><a href={`mailto:${contacts.email}`}>{contacts.email}</a></p>
        <p>{contacts.hours}</p>
      </address>
      <Link className="btn" to="/booking">Записаться онлайн</Link>
    </section>
  );
}
