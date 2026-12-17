import { useState } from 'react'
import emailjs from '@emailjs/browser'

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

const successMessage =
  'Your message has been sent successfully. Thank you for contacting me!'
const errorMessage = 'Unable to send your message. Please try again later.'
const setupMessage =
  'The contact form is ready, but EmailJS is not configured yet. Add the service ID, template ID, and public key to the deployment environment.'

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!values.message.trim()) errors.message = 'Please enter your message.'

  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSending, setIsSending] = useState(false)

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const isConfigured = Boolean(serviceId && templateId && publicKey)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (isSending) return

    if (values.website) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please review the highlighted fields.' })
      return
    }

    if (!isConfigured) {
      setStatus({ type: 'setup', message: setupMessage })
      return
    }

    const lastSubmitted = Number(localStorage.getItem('portfolio-contact-last-submit') || 0)
    const waitTime = 30 * 1000
    if (Date.now() - lastSubmitted < waitTime) {
      setStatus({
        type: 'error',
        message: 'Please wait 30 seconds before sending another message.',
      })
      return
    }

    setIsSending(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey },
      )
      localStorage.setItem('portfolio-contact-last-submit', String(Date.now()))
      setValues(initialValues)
      setErrors({})
      setStatus({ type: 'success', message: successMessage })
    } catch {
      setStatus({ type: 'error', message: errorMessage })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="contact-form-grid">
        <div className="form-field">
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && <span className="form-error" id="contact-name-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && <span className="form-error" id="contact-email-error">{errors.email}</span>}
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="What would you like to discuss?"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          />
          {errors.subject && <span className="form-error" id="contact-subject-error">{errors.subject}</span>}
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder="Tell me about your project or opportunity..."
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
          {errors.message && <span className="form-error" id="contact-message-error">{errors.message}</span>}
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex="-1"
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>
      {status.message && (
        <p className={`form-status form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
          {status.message}
        </p>
      )}
      <button className="button button-primary contact-submit" type="submit" disabled={isSending}>
        {isSending ? (
          <><span className="button-spinner" aria-hidden="true" /> Sending...</>
        ) : (
          <>Send Message <span aria-hidden="true">→</span></>
        )}
      </button>
    </form>
  )
}
