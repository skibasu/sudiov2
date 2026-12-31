import { initPhotos } from './photos'

type Field = HTMLInputElement | HTMLTextAreaElement

const number = new Intl.NumberFormat(document.documentElement.lang || 'pl')

function updateCounter(field: Field) {
  const count =
    field.parentElement!.querySelector<HTMLElement>('[data-counter]')
  if (!count) return
  const length = Array.from(field.value.trim()).length
  count.textContent =
    number.format(length) + ' / ' + number.format(Number(field.dataset.max))
  return length
}

function validate(field: Field, rejected = false) {
  const length = updateCounter(field)
  const short = length !== undefined && length < Number(field.dataset.min)
  const long = length !== undefined && length > Number(field.dataset.max)
  const value = field.value.trim()
  const missing = field.required && !value
  const invalidEmail =
    field.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^.@\s]{2,}$/.test(value)
  const invalid =
    missing ||
    short ||
    long ||
    rejected ||
    !field.validity.valid ||
    invalidEmail
  let message = field.dataset.invalid
  if (missing) message = field.dataset.required
  else if (short) message = field.dataset.short
  else if (long) message = field.dataset.long

  const error = field.parentElement!.querySelector<HTMLElement>('[aria-live]')!
  const text = invalid ? (message ?? '') : ''
  if (error.textContent !== text) error.textContent = text
  if (invalid) {
    field.setAttribute('aria-invalid', 'true')
  } else {
    field.removeAttribute('aria-invalid')
  }
  const description = [
    length !== undefined && field.id + '-count',
    invalid && error.id
  ]
    .filter(Boolean)
    .join(' ')
  if (description) field.setAttribute('aria-describedby', description)
  else field.removeAttribute('aria-describedby')
  return !invalid
}

export function initForm(component: HTMLElement, signal: AbortSignal) {
  const form = component.querySelector<HTMLFormElement>(
    'form.sudio-contact-fields'
  )
  const button = form?.querySelector<HTMLButtonElement>('button[type=submit]')
  const status = form?.querySelector<HTMLElement>('[role=status]')
  if (!form || !button || !status) return

  const photos = initPhotos(form, signal)
  const fields = Array.from(
    form.querySelectorAll<Field>('.sudio-input input, .sudio-input textarea')
  )
  const report = (message: string, error = false) => {
    status.dataset.state = error ? 'error' : 'success'
    status.textContent = message
  }
  const label = button.textContent
  const busy = (pending: boolean) => {
    photos.busy(pending)
    button.disabled = pending
    button.textContent = pending ? form.dataset.sending! : label
    button.setAttribute('aria-busy', String(pending))
    fields.forEach((field) => {
      field.readOnly = pending
    })
  }

  form.noValidate = true
  busy(false)
  fields.forEach(updateCounter)
  for (const field of fields) {
    field.addEventListener(
      'input',
      () => {
        validate(field)
        if (status.textContent) report('')
      },
      { signal }
    )
  }

  form.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault()
      if (button.disabled) return
      report('')
      const invalid = fields.filter((field) => !validate(field))
      if (invalid.length) {
        invalid[0].focus()
        return
      }

      busy(true)
      try {
        const body = new FormData(form)
        photos.append(body)
        const response = await fetch(form.getAttribute('action')!, {
          method: 'POST',
          body,
          signal
        })
        if (response.status === 413) return photos.report('size')
        const result = await response.json()
        if (response.ok && result.success === true) {
          form.reset()
          photos.reset()
          fields.forEach(updateCounter)
          report(form.dataset.success!)
        } else if (Array.isArray(result.data?.fields)) {
          const errors = fields.filter((field) =>
            result.data.fields.includes(field.name)
          )
          errors.forEach((field) => validate(field, true))
          errors[0]?.focus()
        } else if (result.data?.photo) {
          photos.report(result.data.photo)
        } else if (result.data?.expired) {
          report(form.dataset.expired!, true)
        } else {
          report(form.dataset.error!, true)
        }
      } catch {
        if (!signal.aborted) report(form.dataset.error!, true)
      } finally {
        if (!signal.aborted) busy(false)
      }
    },
    { signal }
  )
}
