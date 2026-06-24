import Login from './pages/Login/Login.jsx'
import Register from './pages/Register/Register.jsx'
import Dashboard from './pages/Dashboard/Dashboard.jsx'
import Guru from './pages/Guru/Guru.jsx'
import Siswa from './pages/Siswa/Siswa.jsx'
import Kelas from './pages/Kelas/Kelas.jsx'
import DetailSiswa from './pages/Siswa/DetailSiswa.jsx'

const routes = [
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/guru', element: <Guru /> },
  { path: '/siswa', element: <Siswa /> },
  { path: '/siswa/:id', element: <DetailSiswa /> },
  { path: '/kelas', element: <Kelas /> },
]

export default routes
