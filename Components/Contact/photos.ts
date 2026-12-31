export function initPhotos(form: HTMLFormElement, signal: AbortSignal) {
  const root = form.querySelector<HTMLElement>('[data-photos]')!
  const input = root.querySelector('input')!
  const add = root.querySelector('button')!
  const list = root.querySelector('ul')!
  const template = root.querySelector('template')!
  const count = root.querySelector('[data-count]')!
  const error = root.querySelector<HTMLElement>('[role=alert]')!
  const limit = Number(root.dataset.limit)
  const messages = JSON.parse(root.dataset.errors!) as Record<string, string>
  const types = input.accept.split(',')
  const files: File[] = []

  function report(code: string) {
    error.textContent = messages[code] || messages.upload
  }

  function render() {
    error.textContent = ''
    count.textContent = String(files.length)
    add.disabled = files.length >= limit
    list.replaceChildren()
    for (const file of files) {
      const row = template.content.cloneNode(true) as DocumentFragment
      row.querySelector('span')!.textContent = file.name
      const remove = row.querySelector('button')!
      remove.setAttribute('aria-label', messages.remove + ' ' + file.name)
      list.append(row)
    }
  }

  add.addEventListener('click', () => input.click(), { signal })
  input.addEventListener(
    'change',
    () => {
      const selected = Array.from(input.files ?? [])
      input.value = ''
      if (!selected.length) return
      if (files.length + selected.length > limit) return report('limit')
      if (selected.some((file) => !types.includes(file.type) || !file.size))
        return report('format')
      let photoBytes = 0
      for (const file of [...files, ...selected]) {
        if (file.type === 'application/pdf') {
          if (file.size > Number(root.dataset.pdfBytes)) return report('size')
        } else {
          photoBytes += file.size
          if (file.size > Number(root.dataset.bytes)) return report('size')
        }
      }
      if (photoBytes > Number(root.dataset.total)) return report('size')
      files.push(...selected)
      render()
    },
    { signal }
  )

  list.addEventListener(
    'click',
    (event) => {
      const button =
        event.target instanceof Element && event.target.closest('button')
      if (!button || button.disabled) return
      const index = Array.from(list.querySelectorAll('button')).indexOf(button)
      if (index < 0) return
      files.splice(index, 1)
      render()
      const buttons = list.querySelectorAll('button')
      ;(buttons[index] ?? buttons[index - 1] ?? add).focus()
    },
    { signal }
  )

  render()
  return {
    report,
    append(body: FormData) {
      for (const file of files) body.append('photos[]', file, file.name)
    },
    busy(pending: boolean) {
      input.disabled = pending
      add.disabled = pending || files.length >= limit
      list.querySelectorAll('button').forEach((button) => {
        button.disabled = pending
      })
    },
    reset() {
      files.length = 0
      render()
    }
  }
}
