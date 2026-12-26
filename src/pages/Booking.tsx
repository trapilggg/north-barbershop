import { FormEvent, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { masters, services, times } from '../data/content';

export default function Booking() {
  const [params] = useSearchParams();
  const [done, setDone] = useState<string | null>(null);
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const service = services.find((s) => s.id === data.get('service'));
    const master = masters.find((m) => m.id === data.get('master'));
    const date = String(data.get('date')).split('-').reverse().join('.');
    setDone(`${service?.name}, ${master?.name ?? 'любой мастер'}, ${date} в ${data.get('time')}`);
  }

  if (done) {
    return (
      <section className="section narrow">
        <h2>Демо-запись оформлена</h2>
        <p>{done}.</p>
        <p>Это демонстрация: данные никуда не отправлены, время не забронировано.</p>
        <Link className="btn" to="/">На главную</Link>
      </section>
    );
  }

  return (
    <section className="section narrow">
      <h2>Запись</h2>
      <form onSubmit={submit}>
        <label>Услуга
          <select name="service" defaultValue={params.get('service') ?? 'cut'}>
            {services.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.price} ₽</option>)}
          </select>
        </label>
        <label>Мастер
          <select name="master" defaultValue={params.get('master') ?? ''}>
            <option value="">Любой свободный</option>
            {masters.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <label>Дата<input type="date" name="date" min={today} required /></label>
        <label>Время<select name="time">{times.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Имя<input name="name" autoComplete="name" required /></label>
        <label>Телефон<input type="tel" name="phone" autoComplete="tel" pattern="[0-9+()\- ]{10,}" title="Не меньше 10 символов: цифры, +, скобки, дефис" required /></label>
        <button className="btn">Записаться</button>
      </form>
    </section>
  );
}
