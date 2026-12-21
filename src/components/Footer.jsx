import './FooterStyles.css'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-inner">
      <div>
        <h2>Have a project in mind?</h2>
        <a className="footer-email" href="mailto:wajastephenofficial@gmail.com">
          wajastephenofficial@gmail.com
        </a>
      </div>
      <ul className="footer-links">
        <li><a href="tel:+233559128632">+233 559 128 632</a></li>
        <li><a href="tel:+233501309911">+233 501 309 911</a></li>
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
