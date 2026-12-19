import { useCallback, useEffect, useState } from 'react'
import './App.css'
import PendaftaranMahasiswa from './components/PendaftaranMahasiswa.jsx'
import PengajuanBeasiswa from './components/PengajuanBeasiswa.jsx'
import PengajuanCuti from './components/PengajuanCuti.jsx'
import PengajuanSurat from './components/PengajuanSurat.jsx'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'pendaftaran', label: 'Pendaftaran Mahasiswa' },
  { id: 'surat', label: 'Pengajuan Surat' },
  { id: 'beasiswa', label: 'Pengajuan Beasiswa' },
  { id: 'cuti', label: 'Pengajuan Cuti' },
]

function App() {
  const [menu, setMenu] = useState('dashboard')
  const [logs, setLogs] = useState([])
  const [dataPengajuan, setDataPengajuan] = useState([])
  const [notification, setNotification] = useState('')

  const addLog = useCallback((message) => {
    const waktu = new Date().toLocaleTimeString()

    setLogs((previous) =>
      [
        {
          id: `${Date.now()}-${Math.random()}`,
          waktu,
          message,
        },
        ...previous,
      ].slice(0, 10),
    )

    console.log(message)
  }, [])

  useEffect(() => {
    if (!notification) return undefined

    const timerId = setTimeout(() => {
      setNotification('')
    }, 3000)

    return () => clearTimeout(timerId)
  }, [notification])

  function handleSave(judul, detail) {
    setDataPengajuan((previous) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        judul,
        detail,
      },
      ...previous,
    ])
    setNotification(`${judul} berhasil dikirim!`)
  }

  function renderForm() {
    const formProps = { onLifecycle: addLog, onSave: handleSave }

    switch (menu) {
      case 'pendaftaran':
        return <PendaftaranMahasiswa {...formProps} />
      case 'surat':
        return <PengajuanSurat {...formProps} />
      case 'beasiswa':
        return <PengajuanBeasiswa {...formProps} />
      case 'cuti':
        return <PengajuanCuti {...formProps} />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-mark" aria-hidden="true">
          CS
        </div>
        <div>
          <p className="eyebrow">PORTAL LAYANAN KAMPUS</p>
          <h1>Campus Service</h1>
          <p>Sistem Layanan Administrasi Mahasiswa</p>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar" aria-label="Navigasi utama">
          <div>
            <p className="sidebar-label">MENU UTAMA</p>
            <nav className="navigation">
              {menuItems.map((item, index) => (
                <button
                  className={`nav-button ${menu === item.id ? 'active' : ''}`}
                  key={item.id}
                  onClick={() => setMenu(item.id)}
                  type="button"
                >
                  <span className="nav-number">0{index + 1}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <p className="sidebar-note">
            Praktikum React
            <br />
            Component Lifecycle
          </p>
        </aside>

        <main className="content">
          {notification && (
            <div className="notification" role="status">
              <span className="notification-check" aria-hidden="true">
                ✓
              </span>
              {notification}
            </div>
          )}

          {menu === 'dashboard' ? (
            <section className="form-card dashboard-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">RINGKASAN</p>
                  <h2>Dashboard</h2>
                  <p className="section-description">
                    Selamat datang di Campus Service. Kelola layanan administrasi
                    mahasiswa dari sini.
                  </p>
                </div>
                <div className="summary">
                  <span>Total pengajuan</span>
                  <strong>{dataPengajuan.length}</strong>
                  <span>pengajuan terkirim</span>
                </div>
              </div>

              <div className="dashboard-divider" />
              <h3 className="subheading">Riwayat Pengajuan</h3>
              {dataPengajuan.length === 0 ? (
                <div className="empty-state">
                  <span aria-hidden="true">▤</span>
                  <p>Belum ada pengajuan.</p>
                  <small>Pengajuan yang kamu kirim akan tampil di sini.</small>
                </div>
              ) : (
                <div className="history-list">
                  {dataPengajuan.map((item) => (
                    <article className="history" key={item.id}>
                      <span className="history-icon" aria-hidden="true">
                        ✓
                      </span>
                      <div>
                        <strong>{item.judul}</strong>
                        <p>{item.detail}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ) : (
            renderForm()
          )}

          <section className="monitor">
            <div className="monitor-heading">
              <div>
                <p className="eyebrow">USEEFFECT</p>
                <h3>Monitoring Component Lifecycle</h3>
              </div>
              <span className="live-indicator">LIVE LOG</span>
            </div>
            <p className="monitor-description">
              Aktivitas komponen yang terakhir terjadi:
            </p>
            {logs.length === 0 ? (
              <p className="no-logs">Belum ada aktivitas.</p>
            ) : (
              <div className="log-list" aria-live="polite">
                {logs.map((log) => (
                  <div className="log" key={log.id}>
                    <time>{log.waktu}</time>
                    <p>{log.message}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
          <footer className="footer">
            React Component Lifecycle <span>•</span> useState &amp; useEffect
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
