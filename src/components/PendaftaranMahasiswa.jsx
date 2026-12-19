import { useEffect, useRef, useState } from 'react'

function PendaftaranMahasiswa({ onLifecycle, onSave }) {
  const [nama, setNama] = useState('')
  const [nim, setNim] = useState('')
  const [email, setEmail] = useState('')
  const [prodi, setProdi] = useState('')
  const firstRender = useRef(true)

  useEffect(() => {
    onLifecycle('Mounting: Form Pendaftaran ditampilkan')

    return () => {
      onLifecycle('Unmounting: Form Pendaftaran dilepas')
    }
  }, [onLifecycle])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    onLifecycle('Updating: Data Pendaftaran berubah')
  }, [nama, nim, email, prodi, onLifecycle])

  function handleSubmit(event) {
    event.preventDefault()
    onSave('Pendaftaran Mahasiswa', `Nama: ${nama} | NIM: ${nim}`)
    setNama('')
    setNim('')
    setEmail('')
    setProdi('')
  }

  return (
    <section className="form-card">
      <p className="eyebrow">LAYANAN MAHASISWA</p>
      <h2>Form Pendaftaran Mahasiswa</h2>
      <p>Silakan masukkan data mahasiswa baru.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nama">Nama Mahasiswa</label>
        <input
          id="nama"
          value={nama}
          onChange={(event) => setNama(event.target.value)}
          placeholder="Masukkan nama"
          required
        />

        <label htmlFor="nim">NIM</label>
        <input
          id="nim"
          value={nim}
          onChange={(event) => setNim(event.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Masukkan email"
          required
        />

        <label htmlFor="prodi">Program Studi</label>
        <select
          id="prodi"
          value={prodi}
          onChange={(event) => setProdi(event.target.value)}
          required
        >
          <option value="">Pilih Program Studi</option>
          <option value="Informatika">Informatika</option>
          <option value="Sistem Informasi">Sistem Informasi</option>
          <option value="Manajemen">Manajemen</option>
        </select>

        <button type="submit">Daftarkan Mahasiswa</button>
      </form>
    </section>
  )
}

export default PendaftaranMahasiswa
