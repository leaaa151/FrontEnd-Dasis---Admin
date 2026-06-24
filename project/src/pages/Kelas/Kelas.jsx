import { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import Input from '../../components/Input/Input.jsx'
import './Kelas.css'

const initialKelas = [
  { id: 1, name: 'XI RPL 1', count: 3, wali: 'Hana Zarafa, S.Pd', jadwal: 'Senin-Rabu' },
  { id: 2, name: 'XI RPL 2', count: 3, wali: 'Citra Ratnasari', jadwal: 'Selasa-Kamis' },
  { id: 3, name: 'XI RPL 3', count: 3, wali: 'Andi Gautama, S.Pd', jadwal: 'Senin-Jumat' },
]

export default function Kelas() {
  const [kelasList, setKelasList] = useState(initialKelas)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', wali: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAdd = () => {
    if (!form.name) return
    setKelasList([...kelasList, { id: Date.now(), count: 0, jadwal: '-', ...form }])
    setForm({ name: '', wali: '' })
    setShowForm(false)
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-heading">Data Kelas</h1>
          <Button variant="accent" onClick={() => setShowForm(!showForm)}>
            + Tambah Kelas
          </Button>
        </div>

        {showForm && (
          <Card className="form-card">
            <h3 className="form-title">Tambah Kelas</h3>
            <div className="form-fields">
              <Input label="Nama Kelas" name="name" placeholder="XI RPL 4" value={form.name} onChange={handleChange} />
              <Input label="Wali Kelas" name="wali" placeholder="Nama wali kelas" value={form.wali} onChange={handleChange} />
            </div>
            <div className="form-actions">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Batal</Button>
              <Button variant="accent" onClick={handleAdd}>Simpan</Button>
            </div>
          </Card>
        )}

        <div className="kelas-grid">
          {kelasList.map((k) => (
            <Card key={k.id} className="kelas-card">
              <div className="kelas-card__header">
                <span className="kelas-card__name">{k.name}</span>
                <span className="kelas-card__badge">{k.count} Siswa</span>
              </div>
              <div className="kelas-card__detail">
                <span className="kelas-card__wali">Wali: {k.wali}</span>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
