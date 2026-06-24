import Sidebar from '../../components/Sidebar/Sidebar.jsx'
import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const guruList = [
  { id: 1, initial: 'H', name: 'Hana Zarafa', nip: '001.Mapel', subject: 'Matematika' },
  { id: 2, initial: 'C', name: 'Citra Ratnasari R.Pd', nip: '002.Mapel', subject: 'Bahasa Inggris' },
  { id: 3, initial: 'D', name: 'Drs.Andi Gautama', nip: '003.Mapel', subject: 'Guru Biasa' },
]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="dashboard">
        <section className="dashboard__section">
          <h2 className="section-title">Data Siswa</h2>
          <div className="dashboard__stats">
            <Card className="stat-card">
              <div className="stat-card__avatar stat-card__avatar--blue">K</div>
              <div className="stat-card__body">
                <span className="stat-card__label">Total Siswa</span>
                <span className="stat-card__value">9</span>
                <p className="stat-card__desc">Jumlah seluruh siswa yang terdaftar dalam sistem</p>
                <Button variant="accent" onClick={() => navigate('/siswa')}>Lihat data siswa</Button>
              </div>
            </Card>
            <Card className="stat-card">
              <div className="stat-card__body">
                <span className="stat-card__label">Total Guru</span>
                <span className="stat-card__value">9</span>
                <p className="stat-card__desc">Jumlah seluruh guru yang terdaftar dalam sistem</p>
                <Button variant="accent" onClick={() => navigate('/guru')}>Tambah data guru</Button>
              </div>
            </Card>
          </div>
        </section>

        <div className="dashboard__columns">
          <section className="dashboard__section">
            <h2 className="section-title">Guru</h2>
            <div className="guru-grid">
              {guruList.map((g) => (
                <Card key={g.id} className="guru-card">
                  <div className="guru-card__avatar">{g.initial}</div>
                  <div className="guru-card__info">
                    <span className="guru-card__name">{g.name}</span>
                    <span className="guru-card__nip">{g.nip}</span>
                    <span className="guru-card__subject">{g.subject}</span>
                  </div>
                </Card>
              ))}
            </div>
            <button className="tambah-btn" onClick={() => navigate('/guru')}>Tambah Guru</button>
          </section>

          <section className="dashboard__section">
            <h2 className="section-title">Siswa</h2>
            <div className="siswa-list">
              <div className="siswa-item" onClick={() => navigate('/siswa')}>
                <div className="siswa-item__avatar">K</div>
                <div className="siswa-item__info">
                  <span className="siswa-item__name">Nama 1</span>
                  <span className="siswa-item__id">aaa-0001118</span>
                </div>
              </div>
              <div className="siswa-item" onClick={() => navigate('/siswa')}>
                <div className="siswa-item__avatar">K</div>
                <div className="siswa-item__info">
                  <span className="siswa-item__name">Nama 2</span>
                  <span className="siswa-item__id">aaa-0001118</span>
                </div>
              </div>
              <div className="siswa-item" onClick={() => navigate('/siswa')}>
                <div className="siswa-item__avatar">K</div>
                <div className="siswa-item__info">
                  <span className="siswa-item__name">Nama 3</span>
                  <span className="siswa-item__id">aaa-0001118</span>
                </div>
              </div>
            </div>
            <button className="tambah-btn" onClick={() => navigate('/siswa')}>Tambah Data</button>
          </section>
        </div>
      </main>
    </div>
  )
}
