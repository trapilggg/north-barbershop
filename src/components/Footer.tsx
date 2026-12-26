import { Link } from 'react-router-dom';
import { contacts, nav } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="logo">NORTH BARBERSHOP</p>
      <nav>{nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}</nav>
      <p>{contacts.hours}. Вымышленный барбершоп, демонстрационный сайт.</p>
    </footer>
  );
}
