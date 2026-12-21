import './FormStyles.css'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const Form = () => {
  const form = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const sendEmail = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm('service_g8w2869', 'template_a9em1fg', form.current, {
        publicKey: 'gIWed3JCNFHvrfVKV',
      })
      form.current.reset()
      setStatus('sent')
    } catch (error) {
      console.error('EmailJS could not send the message:', error)
      setStatus('failed')
    }
  }

  return (
    <div className="wrap">
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <div className="field">
          <label htmlFor="from_name">Name</label>
          <input id="from_name" name="from_name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="from_email">Email</label>
          <input id="from_email" name="from_email" type="email" autoComplete="email" required />
        </div>
        <div className="field field-wide">
          <label htmlFor="from_subject">Subject</label>
          <input id="from_subject" name="from_subject" type="text" required />
        </div>
        <div className="field field-wide">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="7" required />
        </div>
        <div className="field-wide form-submit">
          <button type="submit" className="btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className={`form-status form-status-${status}`}>
            {status === 'sent' && 'Your message has been sent. Thank you!'}
            {status === 'failed' && (
              <>
                Your message wasn’t sent. Please try again, or email me at{' '}
                <a href="mailto:wajastephenofficial@gmail.com">wajastephenofficial@gmail.com</a>.
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  )
}

export default Form
