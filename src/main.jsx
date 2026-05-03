import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// const router = createBrowserRouter([
//   {path: '/', element: <App />},
//   {path: '/', element: <Home />},
//   {path: '/about', element: <About />},
//   {path: '/service', element: <Service />},
//   {path: '/skill', element: <Skill />},
//   {path: '/work', element: <Work />},
//   {path: '/contact', element: <Contact />},
// ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
