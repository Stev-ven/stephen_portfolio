import '../components/ContactStyles.css'
import Heroimg2 from '../components/Heroimg2'
import Form from '../components/Form'

const Contact = () => (
  <section className="contact">
    <div className="contact-panel">
      <Heroimg2
        centered
        heading="Get in touch"
        text="Send me a message here, or use the email and phone numbers below."
      />
      <Form />
    </div>
  </section>
)

export default Contact
