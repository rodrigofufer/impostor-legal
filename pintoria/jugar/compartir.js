const button = document.querySelector('.share')
const text = button.querySelector('span')
const es = document.documentElement.lang === 'es-MX'
const data = {title: document.title, url: document.querySelector('link[rel=canonical]').href}
if (navigator.share || navigator.clipboard) {
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      if (navigator.share) return await navigator.share(data)
      await navigator.clipboard.writeText(data.url)
      const msg = es ? 'Enlace copiado' : 'Link copied'
      button.setAttribute('aria-label', msg)
      text.textContent = msg
      button.querySelector('svg').innerHTML = '<path d="m4 12 5 5L20 6"/>'
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt(es ? 'Copia el enlace' : 'Copy link', data.url)
    }
  })
}
