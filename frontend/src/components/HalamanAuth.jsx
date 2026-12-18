import { useState } from 'react'
import { daftarUser, masuk } from '../services/auth'

const formAwal = {
  nama: '',
  email: '',
  password: '',
}

const akunDemo = [
  { label: 'Pasien', email: 'rani@klinik.test', keterangan: 'Lihat & kelola janji sendiri' },
  { label: 'Staf', email: 'staf@klinik.test', keterangan: 'Kelola semua janji pasien' },
]

function HalamanAuth({ onMasuk }) {
  const [modeDaftar, setModeDaftar] = useState(false)
  const [form, setForm] = useState(formAwal)
  const [pesan, setPesan] = useState('')
  const [sedangProses, setSedangProses] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  function pakaiAkunDemo(email) {
    setForm({ ...formAwal, email, password: 'rahasia123' })
    setPesan('')
    setModeDaftar(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPesan('')
    setSedangProses(true)

    try {
      if (modeDaftar) {
        await daftarUser(form)
        setModeDaftar(false)
        setPesan('Akun berhasil dibuat. Silakan masuk.')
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
    <div className="halaman-auth">
      <aside className="auth-brand">
        <div className="auth-logo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span>Klinik Sejahtera</span>
        </div>
        <h1>Booking klinik, tanpa antre panjang.</h1>
        <p>
          Buat janji temu, pantau statusnya, dan dapatkan bantuan draf dari
          asisten AI — semuanya di satu tempat.
        </p>
        <ul className="auth-fitur">
          <li>Pilih dokter dan jadwal yang tersedia</li>
          <li>Draf cerdas dari keluhan pasien</li>
          <li>Panel staf untuk mengelola janji</li>
        </ul>
        <p className="auth-brand-footer">Dibangun untuk Pekan 11–14</p>
      </aside>

      <section className="auth-form-panel">
        <div className="auth-form-kepala">
          <p className="bagian-eyebrow">Selamat datang</p>
          <h2>{modeDaftar ? 'Buat akun pasien' : 'Masuk ke akun kamu'}</h2>
          <p>
            {modeDaftar
              ? 'Akun baru otomatis terdaftar sebagai pasien.'
              : 'Gunakan akun demo atau masukkan email dan password kamu.'}
          </p>
        </div>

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

        {!modeDaftar && (
          <div className="akun-demo">
            <p className="akun-demo-judul">Coba akun demo</p>
            <div className="akun-demo-list">
              {akunDemo.map((akun) => (
                <button
                  key={akun.email}
                  type="button"
                  className="akun-demo-item"
                  onClick={() => pakaiAkunDemo(akun.email)}
                >
                  <strong>{akun.label}</strong>
                  <span>{akun.email}</span>
                  <small>{akun.keterangan}</small>
                </button>
              ))}
            </div>
            <p className="akun-demo-catatan">Password demo: rahasia123</p>
          </div>
        )}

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
      </section>
    </div>
  )
}

export default HalamanAuth
