import './AboutContentStyles.css'
import { Link } from 'react-router-dom'
import photo from '../assets/dp.webp'

const AboutContent = () => (
  <section className="wrap about">
    <img src={photo} alt="Stephen Waja" width="960" height="852" />
    <div className="about-text">
      <p>
        I’m Stephen, a full-stack web developer. I build web applications with React.js and
        Next.js on the frontend, and Elixir, Python and Laravel on the backend.
      </p>
      <p>
        I like working on both halves of a product: making interfaces that are easy to use,
        and keeping the systems behind them fast and reliable. I care about clean code and
        solving the real problem, and I’m always looking for ways to improve.
      </p>
      <p>
        Two examples are Craft-Ten, a marketplace for booking skilled artisans in Ghana, and
        the construction management system I built for Sidan Associates &amp; Partners. You can
        see both on the <Link to="/projects">projects page</Link>.
      </p>
      <Link to="/contact" className="btn">Get in touch</Link>
    </div>
  </section>
)

export default AboutContent
