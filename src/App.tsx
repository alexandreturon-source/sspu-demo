import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Cidadao } from './pages/Cidadao'
import { Enfermeiro } from './pages/Enfermeiro'
import { Gestor } from './pages/Gestor'
import { Landing } from './pages/Landing'
import { Medico } from './pages/Medico'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/cidadao" element={<Cidadao />} />
        <Route path="/medico" element={<Medico />} />
        <Route path="/enfermeiro" element={<Enfermeiro />} />
        <Route path="/gestor" element={<Gestor />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
