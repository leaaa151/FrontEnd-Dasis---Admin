import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import Input from '../../components/Input/Input.jsx'
import './Guru.css'

const initialGuru = [
  { id: 1, initial: 'H', name: 'Hana Zarafa', nip: '001.Mapel', subject: 'Matematika' },
  { id: 2, initial: 'C', name: 'Citra Ratnasari R.Pd', nip: '002.Mapel', subject: 'Bahasa Inggris' },
  { id: 3, initial: 'D', name: 'Drs.Andi Gautama', nip: '003.Mapel', subject: 'Guru Biasa' },
]

export default function Guru() {
  const [guruList, setGuruList] = useState(initialGuru)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', nip: '', subject: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAdd = () => {
    if (!form.name) return
    const initial = form.name.charAt(0).toUpperCase()
    setGuruList([...guruList, { id: Date.now(), initial, ...form }])
    setForm({ name: '', nip: '', subject: '' })
    setShowForm(false)
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-heading">Data Guru</h1>
          <Button variant="accent" onClick={() => setShowForm(!showForm)}>
            + Tambah Guru
          </Button>
        </div>

        {showForm && (
          <Card className="form-card">
            <h3 className="form-title">Tambah Data Guru</h3>
            <div className="form-fields">
              <Input label="Nama Lengkap" name="name" placeholder="Nama guru" value={form.name} onChange={handleChange} />
              <Input label="NIP" name="nip" placeholder="NIP guru" value={form.nip} onChange={handleChange} />
              <Input label="Mata Pelajaran" name="subject" placeholder="Mata pelajaran" value={form.subject} onChange={handleChange} />
            </div>
            <div className="form-actions">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Batal</Button>
              <Button variant="accent" onClick={handleAdd}>Simpan</Button>
            </div>
          </Card>
        )}

        <div className="guru-grid-page">
          {guruList.map((g) => (
            <Card key={g.id} className="guru-page-card">
              <div className="guru-page-card__avatar">{g.initial}</div>
              <div className="guru-page-card__info">
                <span className="guru-page-card__name">{g.name}</span>
                <span className="guru-page-card__nip">{g.nip}</span>
                <span className="guru-page-card__subject">{g.subject}</span>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
