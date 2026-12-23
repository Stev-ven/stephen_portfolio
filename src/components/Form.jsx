import './FormStyles.css'
import { useRef, useState } from 'react'
import { email } from '../contactDetails'

// Web3Forms emails each message to the address the access key was created with.
// The key is meant to be public, so it can live in the page.
const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = '8f96426c-cf52-4ab0-ad94-f98c823e46c0'

const Form = () => {
  const form = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const sendEmail = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form.current),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.success) {
        throw new Error(result.message || `HTTP ${response.status}`)
      }
      form.current.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Web3Forms could not send the message:', error)
      setStatus('failed')
    }
  }

  return (
    <div className="wrap">
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
        <input type="hidden" name="from_name" value="Portfolio website" />
        {/* Spam trap: hidden from people, so only bots tick it. */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: 'none' }}
        />
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field field-wide">
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" type="text" required />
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
                <a href={`mailto:${email}`}>{email}</a>.
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  )
}

export default Form
