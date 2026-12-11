'use client'

import { useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { EMPTY_ESTIMATE_FORM, paintingServices, submitEstimateRequest } from './estimateForm'
import type { EstimateFormData, EstimateSubmitHandler } from './estimateForm'

type Status = 'idle' | 'loading' | 'success' | 'error'

interface EstimateContactFormProps {
  onSubmit?: EstimateSubmitHandler
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldBase =
  'w-full rounded-2xl border border-[#2A4560] bg-[#102333]/60 px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-all duration-200 focus:border-[#FFC928] focus:outline-none focus:ring-2 focus:ring-[#FFC928]/30'

export default function EstimateContactForm({ onSubmit }: EstimateContactFormProps) {
  const [values, setValues] = useState<EstimateFormData>(EMPTY_ESTIMATE_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof EstimateFormData, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  function update<K extends keyof EstimateFormData>(key: K, value: EstimateFormData[K]) {
    setValues(v => ({ ...v, [key]: value }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof EstimateFormData, string>> = {}
    if (!values.fullName.trim()) next.fullName = 'Please enter your full name.'
    if (!values.email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (!values.phone.trim()) next.phone = 'Please enter your phone number.'
    if (!values.service) next.service = 'Please select a painting service.'
    if (!values.projectDetails.trim()) next.projectDetails = 'Please add a few details about your project.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setMessage('')
    if (!validate()) { setStatus('idle'); return }

    setStatus('loading')
    try {
      const handler = onSubmit ?? submitEstimateRequest
      await handler({ ...values, email: values.email.trim(), fullName: values.fullName.trim() })
      setStatus('success')
      setMessage('Thank you! Your request has been received.')
      setValues(EMPTY_ESTIMATE_FORM)
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again. Nothing was sent.')
    }
  }

  const errorId = (k: keyof EstimateFormData) => `estimate-${k}-error`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Request a free painting estimate">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="estimate-fullName" className="mb-2 block text-sm font-medium text-gray-200">Full Name</label>
          <input
            id="estimate-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={e => update('fullName', e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? errorId('fullName') : undefined}
            aria-required="true"
            required
            className={`${fieldBase} ${errors.fullName ? 'border-red-400' : ''}`}
            placeholder="Your name"
          />
          {errors.fullName ? <p id={errorId('fullName')} role="alert" className="mt-1.5 text-xs text-red-400">{errors.fullName}</p> : null}
        </div>

        <div>
          <label htmlFor="estimate-email" className="mb-2 block text-sm font-medium text-gray-200">Email Address</label>
          <input
            id="estimate-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={e => update('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorId('email') : undefined}
            aria-required="true"
            required
            className={`${fieldBase} ${errors.email ? 'border-red-400' : ''}`}
            placeholder="you@example.com"
          />
          {errors.email ? <p id={errorId('email')} role="alert" className="mt-1.5 text-xs text-red-400">{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="estimate-phone" className="mb-2 block text-sm font-medium text-gray-200">Phone Number</label>
          <input
            id="estimate-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={e => update('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? errorId('phone') : undefined}
            aria-required="true"
            required
            className={`${fieldBase} ${errors.phone ? 'border-red-400' : ''}`}
            placeholder="(555) 123-4567"
          />
          {errors.phone ? <p id={errorId('phone')} role="alert" className="mt-1.5 text-xs text-red-400">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="estimate-service" className="mb-2 block text-sm font-medium text-gray-200">Painting Service</label>
          <select
            id="estimate-service"
            name="service"
            value={values.service}
            onChange={e => update('service', e.target.value)}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? errorId('service') : undefined}
            aria-required="true"
            required
            className={`${fieldBase} appearance-none ${errors.service ? 'border-red-400' : ''}`}
          >
            <option value="" disabled>Select a service</option>
            {paintingServices.map(s => <option key={s} value={s} className="text-[#102333]">{s}</option>)}
          </select>
          {errors.service ? <p id={errorId('service')} role="alert" className="mt-1.5 text-xs text-red-400">{errors.service}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="estimate-projectDetails" className="mb-2 block text-sm font-medium text-gray-200">Project Details</label>
        <textarea
          id="estimate-projectDetails"
          name="projectDetails"
          rows={4}
          value={values.projectDetails}
          onChange={e => update('projectDetails', e.target.value)}
          aria-invalid={!!errors.projectDetails}
          aria-describedby={errors.projectDetails ? errorId('projectDetails') : undefined}
          aria-required="true"
          required
          className={`${fieldBase} resize-y ${errors.projectDetails ? 'border-red-400' : ''}`}
          placeholder="Tell us about your space, scope and any specific requirements..."
        />
        {errors.projectDetails ? <p id={errorId('projectDetails')} role="alert" className="mt-1.5 text-xs text-red-400">{errors.projectDetails}</p> : null}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFC928] px-8 py-4 text-sm font-bold text-[#102333] shadow-lg shadow-[#FFC928]/20 transition-all duration-300 hover:bg-[#E5B424] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
      >
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {status === 'loading' ? 'Sending...' : 'Request a Free Estimate'}
        {status !== 'loading' ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
      </button>

      {status === 'success' ? (
        <p role="status" aria-live="polite" className="flex items-center gap-2 rounded-2xl border border-[#FFC928]/30 bg-[#FFC928]/10 px-4 py-3 text-sm text-[#FFC928]">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {message}
        </p>
      ) : null}
      {status === 'error' ? (
        <p role="alert" aria-live="assertive" className="flex items-center gap-2 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {message}
        </p>
      ) : null}
    </form>
  )
}
