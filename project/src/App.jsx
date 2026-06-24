import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login/Login.jsx'
import Register from './pages/Register/Register.jsx'
import Dashboard from './pages/Dashboard/Dashboard.jsx'
import Guru from './pages/Guru/Guru.jsx'
import Siswa from './pages/Siswa/Siswa.jsx'
import DetailSiswa from './pages/Siswa/DetailSiswa.jsx'
import Kelas from './pages/Kelas/Kelas.jsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/guru" element={<Guru />} />
        <Route path="/siswa" element={<Siswa />} />
        <Route path="/siswa/:id" element={<DetailSiswa />} />
        <Route path="/kelas" element={<Kelas />} />
      </Routes>
    </BrowserRouter>
  )
}
