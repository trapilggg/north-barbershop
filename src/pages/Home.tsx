import { Link } from 'react-router-dom';
import { heroImage } from '../data/content';
import { Contacts, Gallery, Masters, Services } from '../components/Sections';

export default function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(0deg, #0a0a0a 2%, rgba(10,10,10,.35)), url(${heroImage})` }}>
        <h1>NORTH<span>BARBERSHOP</span></h1>
        <p>Спокойное место для точной стрижки и ухода за бородой.</p>
        <div className="actions">
          <Link className="btn" to="/booking">Записаться</Link>
          <Link className="btn ghost" to="/services">Посмотреть цены</Link>
        </div>
      </section>
      <Services />
      <Masters />
      <Gallery />
      <Contacts />
    </>
  );
}
