import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import RingkasanJanji from './components/RingkasanJanji'
import FormJanjiTemu from './components/FormJanjiTemu'
import DaftarJanji from './components/DaftarJanji'
import TipsKesehatan from './components/TipsKesehatan'
import HalamanAuth from './components/HalamanAuth'
import {
  ambilSemuaJanjiTemu,
  konfirmasiJanjiTemu,
  tambahJanjiTemu,
  ubahJanjiTemu,
  hapusJanjiTemu,
} from './services/janjiTemu'
import { ambilUser, keluar } from './services/auth'
import { filterJanjiTemu, hitungRingkasanJanji } from './utils/janjiTemu'
import { daftarDokter } from './data/dokter'
import './App.css'

function App() {
  const [user, setUser] = useState(() => ambilUser())
  const [daftarJanji, setDaftarJanji] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMuat, setErrorMuat] = useState('')
  const [pesanForm, setPesanForm] = useState('')
  const [janjiDiedit, setJanjiDiedit] = useState(null)
  const [kataKunci, setKataKunci] = useState('')
  const [kataKunciTunda, setKataKunciTunda] = useState('')

  const adalahStaf = user?.role === 'staf'

  async function ambilJanji() {
    setLoading(true)
    setErrorMuat('')

    try {
      const data = await ambilSemuaJanjiTemu()
      setDaftarJanji(data)
    } catch (err) {
      if (err.status === 401) {
        keluar()
        setUser(null)
        return
      }

      setErrorMuat(err.message || 'Gagal mengambil data janji temu')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      ambilJanji()
    }
  }, [user])

  // Tunda update kata kunci pencarian biar filter nggak jalan tiap ketikan
  useEffect(() => {
    const timer = setTimeout(() => {
      setKataKunciTunda(kataKunci)
    }, 400)

    return () => clearTimeout(timer)
  }, [kataKunci])

  const daftarTampil = useMemo(
    () => filterJanjiTemu(daftarJanji, kataKunciTunda),
    [daftarJanji, kataKunciTunda],
  )

  const ringkasan = useMemo(() => hitungRingkasanJanji(daftarJanji), [daftarJanji])

  function handleKeluar() {
    keluar()
    setUser(null)
    setDaftarJanji([])
    setJanjiDiedit(null)
  }

  async function tambahJanji(janjiBaru) {
    try {
      const janjiTersimpan = await tambahJanjiTemu({
        ...janjiBaru,
        jam: janjiBaru.jam.replace(':', '.'),
      })

      setDaftarJanji([...daftarJanji, janjiTersimpan])
      setPesanForm('')
      return true
    } catch (err) {
      setPesanForm(err.message || 'Gagal menambah janji temu')
      return false
    }
  }

  function mulaiUbah(janji) {
    setJanjiDiedit(janji)
    setPesanForm('')
  }

  async function ubahJanji(id, perubahan) {
    try {
      const janjiTerubah = await ubahJanjiTemu(id, {
        ...perubahan,
        jam: perubahan.jam.replace(':', '.'),
      })

      setDaftarJanji(
        daftarJanji.map((janji) => (janji.id === id ? janjiTerubah : janji)),
      )
      setJanjiDiedit(null)
      setPesanForm('')
      return true
    } catch (err) {
      setPesanForm(err.message || 'Gagal mengubah janji temu')
      return false
    }
  }

  async function konfirmasi(janji) {
    try {
      const janjiTerubah = await konfirmasiJanjiTemu(janji.id)
      setDaftarJanji(
        daftarJanji.map((item) => (item.id === janji.id ? janjiTerubah : item)),
      )
      setPesanForm('')
    } catch (err) {
      setPesanForm(err.message || 'Gagal mengonfirmasi janji temu')
    }
  }

  async function hapusJanji(janji) {
    const setuju = window.confirm(`Hapus janji temu ${janji.namaPasien}?`)
    if (!setuju) {
      return
    }

    try {
      await hapusJanjiTemu(janji.id)
      setDaftarJanji(daftarJanji.filter((item) => item.id !== janji.id))
      setPesanForm('')

      if (janjiDiedit && janjiDiedit.id === janji.id) {
        setJanjiDiedit(null)
      }
    } catch (err) {
      setPesanForm(err.message || 'Gagal menghapus janji temu')
    }
  }

  if (!user) {
    return <HalamanAuth onMasuk={setUser} />
  }

  return (
    <div className="app">
      <Header
        judul={adalahStaf ? 'Panel Klinik' : 'Booking Klinik Sejahtera'}
        subjudul={
          adalahStaf
            ? 'Kelola dan konfirmasi janji temu seluruh pasien'
            : 'Buat dan pantau janji temu kamu'
        }
        peran={user.role}
        nama={user.nama}
      />

      <div className="sesi-pengguna">
        <div className="sesi-info">
          <span className="sesi-avatar" aria-hidden="true">
            {user.nama.charAt(0).toUpperCase()}
          </span>
          <div>
            <strong>{user.nama}</strong>
            <span>{user.email}</span>
          </div>
        </div>
        <button type="button" className="tombol-keluar" onClick={handleKeluar}>
          Keluar
        </button>
      </div>

      <RingkasanJanji ringkasan={ringkasan} />

      {pesanForm && (
        <div className="tips-error" role="alert">
          <p>{pesanForm}</p>
        </div>
      )}

      <FormJanjiTemu
        daftarDokter={daftarDokter}
        onTambah={tambahJanji}
        janjiDiedit={janjiDiedit}
        onUbah={ubahJanji}
        onBatalUbah={() => setJanjiDiedit(null)}
        namaPasienAwal={adalahStaf ? '' : user.nama}
        adalahStaf={adalahStaf}
      />

      {loading && <p className="data-kosong">Memuat data janji temu...</p>}

      {errorMuat && (
        <div className="tips-error" role="alert">
          <p>{errorMuat}</p>
          <button type="button" className="tombol-coba-lagi" onClick={ambilJanji}>
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !errorMuat && (
        <DaftarJanji
          daftar={daftarTampil}
          onUbah={mulaiUbah}
          onHapus={hapusJanji}
          onKonfirmasi={konfirmasi}
          kataKunci={kataKunci}
          onCari={setKataKunci}
          judul={adalahStaf ? 'Semua Janji Temu' : 'Janji Temu Saya'}
          adalahStaf={adalahStaf}
        />
      )}

      <TipsKesehatan />

      <footer className="app-footer">
        <span>Booking Klinik Sejahtera</span>
        <span>Rajaa Azharul Hanafi · 103022400116</span>
      </footer>
    </div>
  )
}

export default App
