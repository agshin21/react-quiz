import './index.css'

import { Route, BrowserRouter as Router, Routes } from 'react-router'

import App from './App.tsx'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <Router>
   <Routes>
    <Route path="/" element={<App />}/>
   </Routes>
  </Router>,
)
