import "./hero.css"
import { useNavigate, useLocation, Link } from 'react-router-dom';

export default function HeroSection() {
  return (
     <section className="hero">
    <img src="./hero.png" alt="Hero Background" />
    <div className="hero-content">
      <h1>The Future of <br />Healthcare Access</h1>
      <p>At PulseOne we believe that quality healthcare should not <br className="desktop-break" />  depend on where you live or how much money you have</p>
      <button>Sign up</button>
    </div>
  </section>
  );
}
