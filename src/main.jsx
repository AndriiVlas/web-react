import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/main.scss'
import './styles/tw.css'
import App from './App.jsx'
import { store } from './app/store.js'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provide store={store}>
      <BrowserRouter basename="/web-react/">
        <App/>
      </BrowserRouter>
    </Provide>
  </StrictMode>
)
