import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const raiz = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// No site publicado o HTML já vem pré-renderizado (bom para o SEO):
// o React só "liga" os eventos. No modo dev a div vem vazia e renderiza do zero.
if (raiz.hasChildNodes()) ReactDOM.hydrateRoot(raiz, app)
else ReactDOM.createRoot(raiz).render(app)
