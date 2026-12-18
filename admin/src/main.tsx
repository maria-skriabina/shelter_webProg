import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = document.getElementById('root')

if (!root) {
  throw new Error('В index.html не найден элемент с id="root"')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)