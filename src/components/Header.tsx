import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav } from '../data/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="header">
      <Link to="/" className="logo">NORTH</Link>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}
      </button>
      <nav className={open ? 'nav open' : 'nav'}>
        {nav.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
        <Link to="/booking" className="btn">Записаться</Link>
      </nav>
    </header>
  );
}
