import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import Input from '../../components/Input/Input.jsx'
import './Siswa.css'

const initialSiswa = [
  { id: 1, initial: 'K', name: 'Nama 1', nisn: 'aaa-0001118', kelas: 'XI RPL 1' },
  { id: 2, initial: 'K', name: 'Nama 2', nisn: 'aaa-0001119', kelas: 'XI RPL 1' },
  { id: 3, initial: 'K', name: 'Nama 3', nisn: 'aaa-0001120', kelas: 'XI RPL 2' },
]

export default function Siswa() {
  const navigate = useNavigate()
  const [siswaList, setSiswaList] = useState(initialSiswa)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', nisn: '', kelas: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAdd = () => {
    if (!form.name) return
    const initial = form.name.charAt(0).toUpperCase()
    setSiswaList([...siswaList, { id: Date.now(), initial, ...form }])
    setForm({ name: '', nisn: '', kelas: '' })
    setShowForm(false)
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-heading">Data Siswa</h1>
          <Button variant="accent" onClick={() => setShowForm(!showForm)}>
            + Tambah Siswa
          </Button>
        </div>

        {showForm && (
          <Card className="form-card">
            <h3 className="form-title">Tambah Data Siswa</h3>
            <div className="form-fields">
              <Input label="Nama Lengkap" name="name" placeholder="Nama siswa" value={form.name} onChange={handleChange} />
              <Input label="NISN" name="nisn" placeholder="Nomor NISN" value={form.nisn} onChange={handleChange} />
              <Input label="Kelas" name="kelas" placeholder="Contoh: XI RPL 1" value={form.kelas} onChange={handleChange} />
            </div>
            <div className="form-actions">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Batal</Button>
              <Button variant="accent" onClick={handleAdd}>Simpan</Button>
            </div>
          </Card>
        )}

        <div className="siswa-list-page">
          {siswaList.map((s) => (
            <Card
              key={s.id}
              className="siswa-page-card"
              onClick={() => navigate(`/siswa/${s.id}`, { state: s })}
            >
              <div className="siswa-page-card__avatar">{s.initial}</div>
              <div className="siswa-page-card__info">
                <span className="siswa-page-card__name">{s.name}</span>
                <span className="siswa-page-card__nisn">{s.nisn}</span>
                <span className="siswa-page-card__kelas">{s.kelas}</span>
              </div>
              <span className="siswa-page-card__arrow">›</span>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
