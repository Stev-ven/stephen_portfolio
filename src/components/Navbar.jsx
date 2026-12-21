import './Navbar.styles.css'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => (
  <header className="header">
    <div className="wrap header-inner">
      <Link to="/" className="logo" aria-label="Stephen, home">&lt;stephen /&gt;</Link>
      <nav aria-label="Main">
        <ul className="nav-menu">
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>
    </div>
  </header>
)

export default Navbar
