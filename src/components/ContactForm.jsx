import { useState } from 'react'
import { useLang } from '../context/LangContext'
import styles from './ContactForm.module.css'

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function ContactForm() {
  const { t } = useLang()
  const f = t.form
  const [fields,    setFields]    = useState(INITIAL)
  const [errors,    setErrors]    = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate(fields) {
    const errors = {}
    if (!fields.name.trim())    errors.name    = f.errName
    if (!fields.email.trim())   errors.email   = f.errEmail
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = f.errEmailInvalid
    if (!fields.message.trim()) errors.message = f.errMessage
    return errors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={styles.success} role="alert">
        <span className={styles.successIcon}>🍺</span>
        <p>{f.successLine1}</p>
        <p>{f.successLine2}</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>{f.title}</h2>

      {[
        { id: 'name',    label: f.name,    type: 'text',  ph: f.namePh,    ac: 'name'  },
        { id: 'email',   label: f.email,   type: 'email', ph: f.emailPh,   ac: 'email' },
        { id: 'subject', label: f.subject, type: 'text',  ph: f.subjectPh, ac: 'off'   },
      ].map(({ id, label, type, ph, ac }) => (
        <div className={styles.group} key={id}>
          <label className={styles.label} htmlFor={`cf-${id}`}>{label}</label>
          <input
            className={[styles.input, errors[id] ? styles.inputError : ''].join(' ')}
            id={`cf-${id}`} type={type} name={id}
            value={fields[id]} onChange={handleChange}
            placeholder={ph} autoComplete={ac}
          />
          {errors[id] && <span className={styles.error} role="alert">{errors[id]}</span>}
        </div>
      ))}

      <div className={styles.group}>
        <label className={styles.label} htmlFor="cf-message">{f.message}</label>
        <textarea
          className={[styles.textarea, errors.message ? styles.inputError : ''].join(' ')}
          id="cf-message" name="message"
          value={fields.message} onChange={handleChange}
          placeholder={f.messagePh} rows={5}
        />
        {errors.message && <span className={styles.error} role="alert">{errors.message}</span>}
      </div>

      <button type="submit" className={styles.submit}>{f.submit}</button>
    </form>
  )
}
