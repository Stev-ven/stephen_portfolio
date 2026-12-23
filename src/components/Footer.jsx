import './FooterStyles.css'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { email, phones } from '../contactDetails'

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-inner">
      <div>
        <h2>Have a project in mind?</h2>
        <a className="footer-email" href={`mailto:${email}`}>
          {email}
        </a>
      </div>
      <ul className="footer-links">
        {phones.map((phone) => (
          <li key={phone.href}><a href={phone.href}>{phone.label}</a></li>
        ))}
        <li>
          <a href="https://www.linkedin.com/in/stephen-waja-35852337a/">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </li>
        <li>
          <a href="https://github.com/Stev-ven">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </li>
      </ul>
    </div>
  </footer>
)

export default Footer
