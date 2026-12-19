import { useEffect, useRef, useState } from 'react'

function PengajuanBeasiswa({ onLifecycle, onSave }) {
  const [nim, setNim] = useState('')
  const [jenis, setJenis] = useState('')
  const [alasan, setAlasan] = useState('')
  const firstRender = useRef(true)

  useEffect(() => {
    onLifecycle('Mounting: Form Beasiswa ditampilkan')

    return () => {
      onLifecycle('Unmounting: Form Beasiswa dilepas')
    }
  }, [onLifecycle])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    onLifecycle('Updating: Data Form Beasiswa berubah')
  }, [nim, jenis, alasan, onLifecycle])

  function handleSubmit(event) {
    event.preventDefault()
    onSave('Pengajuan Beasiswa', `NIM: ${nim} | Jenis: ${jenis}`)
    setNim('')
    setJenis('')
    setAlasan('')
  }

  return (
    <section className="form-card">
      <p className="eyebrow">LAYANAN MAHASISWA</p>
      <h2>Form Pengajuan Beasiswa</h2>
      <p>Lengkapi informasi pengajuan beasiswa.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="beasiswa-nim">NIM</label>
        <input
          id="beasiswa-nim"
          value={nim}
          onChange={(event) => setNim(event.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="jenis-beasiswa">Jenis Beasiswa</label>
        <select
          id="jenis-beasiswa"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
          required
        >
          <option value="">Pilih Beasiswa</option>
          <option value="Beasiswa Prestasi">Beasiswa Prestasi</option>
          <option value="Beasiswa KIP">Beasiswa KIP</option>
          <option value="Beasiswa Bantuan Pendidikan">
            Beasiswa Bantuan Pendidikan
          </option>
        </select>

        <label htmlFor="alasan">Alasan Pengajuan</label>
        <textarea
          id="alasan"
          value={alasan}
          onChange={(event) => setAlasan(event.target.value)}
          placeholder="Tuliskan alasan pengajuan"
          required
        />

        <button type="submit">Kirim Pengajuan Beasiswa</button>
      </form>
    </section>
  )
}

export default PengajuanBeasiswa
