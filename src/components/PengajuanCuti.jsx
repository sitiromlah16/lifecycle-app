import { useEffect, useRef, useState } from 'react'

function PengajuanCuti({ onLifecycle, onSave }) {
  const [nim, setNim] = useState('')
  const [alasan, setAlasan] = useState('')
  const [semester, setSemester] = useState('')
  const firstRender = useRef(true)

  useEffect(() => {
    onLifecycle('Mounting: Form Pengajuan Cuti ditampilkan')

    return () => {
      onLifecycle('Unmounting: Form Pengajuan Cuti dilepas')
    }
  }, [onLifecycle])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    onLifecycle('Updating: Data Pengajuan Cuti berubah')
  }, [nim, alasan, semester, onLifecycle])

  function handleSubmit(event) {
    event.preventDefault()
    onSave(
      'Pengajuan Cuti',
      `NIM: ${nim} | Semester: ${semester} | Alasan: ${alasan}`,
    )
    setNim('')
    setAlasan('')
    setSemester('')
  }

  return (
    <section className="form-card">
      <p className="eyebrow">LAYANAN MAHASISWA</p>
      <h2>Form Pengajuan Cuti</h2>
      <p>Lengkapi informasi pengajuan cuti akademik.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="cuti-nim">NIM</label>
        <input
          id="cuti-nim"
          value={nim}
          onChange={(event) => setNim(event.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="semester">Semester</label>
        <select
          id="semester"
          value={semester}
          onChange={(event) => setSemester(event.target.value)}
          required
        >
          <option value="">Pilih Semester</option>
          <option value="Semester 1">Semester 1</option>
          <option value="Semester 2">Semester 2</option>
          <option value="Semester 3">Semester 3</option>
          <option value="Semester 4">Semester 4</option>
          <option value="Semester 5">Semester 5</option>
          <option value="Semester 6">Semester 6</option>
          <option value="Semester 7">Semester 7</option>
          <option value="Semester 8">Semester 8</option>
        </select>

        <label htmlFor="alasan-cuti">Alasan Cuti</label>
        <textarea
          id="alasan-cuti"
          value={alasan}
          onChange={(event) => setAlasan(event.target.value)}
          placeholder="Tuliskan alasan pengajuan cuti"
          required
        />

        <button type="submit">Kirim Pengajuan Cuti</button>
      </form>
    </section>
  )
}

export default PengajuanCuti
