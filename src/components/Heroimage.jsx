import './HeroimageStyles.css'
import { Link } from 'react-router-dom'

const Heroimage = () => (
  <section className="hero">
    <div className="wrap">
      <h1>I build web applications from frontend to backend</h1>
      <p>I’m Stephen Waja, a full-stack developer in Accra, Ghana.</p>
      <div className="hero-actions">
        <Link to="/projects" className="btn">See my projects</Link>
        <Link to="/contact" className="btn btn-light">Get in touch</Link>
      </div>
    </div>
  </section>
)

export default Heroimage
