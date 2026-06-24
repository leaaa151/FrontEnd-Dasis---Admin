import { useLocation, useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import './DetailSiswa.css'

export default function DetailSiswa() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const siswa = state || {
    initial: 'K',
    name: 'Nama Siswa',
    nisn: 'aaa-0001118',
    kelas: 'XI RPL 1',
  }

  const detailFields = [
    { label: 'Nama lengkap', value: siswa.name },
    { label: 'foto siswa', value: '[foto siswa]' },
    { label: 'NISN', value: siswa.nisn },
    { label: 'tempat lahir', value: 'Bandung' },
    { label: 'tanggal lahir', value: '01/01/2005' },
    { label: 'agama', value: 'Islam' },
    { label: 'alamat', value: 'Jl. Contoh No.1' },
    { label: 'rt', value: '001' },
    { label: 'rw', value: '002' },
    { label: 'desa', value: 'Contoh Desa' },
    { label: 'kelurahan', value: 'Contoh Kel.' },
    { label: 'tahun pelajaran', value: '2024/2025' },
    { label: 'status siswa (aktif, lulus, pindah, dll)', value: 'Aktif' },
  ]

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-content">
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/siswa')}>← Kembali</button>
          <h1 className="page-heading">Kelas {siswa.kelas}</h1>
        </div>

        <Card className="detail-card">
          <div className="detail-header">
            <div className="detail-avatar">{siswa.initial}</div>
            <span className="detail-name">{siswa.name}</span>
          </div>
          <div className="detail-fields">
            {detailFields.map((f) => (
              <div key={f.label} className="detail-field">
                <span className="detail-field__label">{f.label}</span>
                <span className="detail-field__value">{f.value}</span>
              </div>
            ))}
          </div>
          <div className="detail-actions">
            <Button variant="accent">edit</Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
