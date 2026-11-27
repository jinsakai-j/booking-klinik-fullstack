import { useState } from 'react'
import { daftarUser, masuk } from '../services/auth'

const formAwal = {
  nama: '',
  email: '',
  password: '',
}

function HalamanAuth({ onMasuk }) {
  const [modeDaftar, setModeDaftar] = useState(false)
  const [form, setForm] = useState(formAwal)
  const [pesan, setPesan] = useState('')
  const [sedangProses, setSedangProses] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPesan('')
    setSedangProses(true)

    try {
      if (modeDaftar) {
        await daftarUser(form)
        setModeDaftar(false)
        setPesan('Akun berhasil dibuat. Silakan login.')
      } else {
        const user = await masuk({
          email: form.email,
          password: form.password,
        })
        onMasuk(user)
      }
    } catch (err) {
      setPesan(err.message || 'Terjadi kesalahan')
    } finally {
      setSedangProses(false)
    }
  }

  return (
    <div className="app">
      <div className="halaman-auth">
        <h1>Booking Klinik Sejahtera</h1>
        <p>Masuk dulu untuk mengelola janji temu pasien.</p>

        <form className="form-auth" onSubmit={handleSubmit}>
          {modeDaftar && (
            <div className="form-baris">
              <label htmlFor="nama">Nama lengkap</label>
              <input
                id="nama"
                name="nama"
                type="text"
                value={form.nama}
                onChange={handleChange}
                placeholder="Nama lengkap"
                required
              />
            </div>
          )}

          <div className="form-baris">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="form-baris">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimal 8 karakter"
              required
            />
          </div>

          {pesan && <p className="pesan-auth">{pesan}</p>}

          <button type="submit" className="tombol-tambah" disabled={sedangProses}>
            {sedangProses
              ? 'Tunggu sebentar...'
              : modeDaftar
                ? 'Buat Akun'
                : 'Masuk'}
          </button>
        </form>

        <button
          type="button"
          className="tombol-ganti-mode"
          onClick={() => {
            setModeDaftar(!modeDaftar)
            setPesan('')
          }}
        >
          {modeDaftar
            ? 'Sudah punya akun? Masuk'
            : 'Belum punya akun? Daftar'}
        </button>
      </div>
    </div>
  )
}

export default HalamanAuth
