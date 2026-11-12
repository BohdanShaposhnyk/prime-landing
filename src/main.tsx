import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ChargeSplitPage from '@/site'
import '@/site/styles/index.css'

const index = document.getElementById('cs-index')
const pageHeading = index?.querySelector('h1')
if (pageHeading) {
  const text = document.createElement('p')
  text.textContent = pageHeading.textContent
  pageHeading.replaceWith(text)
}
index?.setAttribute('aria-hidden', 'true')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChargeSplitPage />
  </StrictMode>,
)
