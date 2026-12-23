import '../components/ContactStyles.css'
import Heroimg2 from '../components/Heroimg2'
import Form from '../components/Form'
import { email, phones } from '../contactDetails'

const Contact = () => (
  <section className="contact">
    <div className="contact-panel">
      <Heroimg2
        centered
        heading="Get in touch"
        text="Send me a message here, or use the email and phone numbers below."
      />
      <Form />
      <div className="wrap">
        <dl className="contact-direct">
          <div>
            <dt>Email</dt>
            <dd>
              <a className="text-link" href={`mailto:${email}`}>{email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            {phones.map((phone) => (
              <dd key={phone.href}>
                <a className="text-link" href={phone.href}>{phone.label}</a>
              </dd>
            ))}
          </div>
        </dl>
      </div>
    </div>
  </section>
)

export default Contact
