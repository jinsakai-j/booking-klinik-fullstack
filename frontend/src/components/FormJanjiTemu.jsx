import { useEffect, useState } from 'react'
import { mintaSaranBooking } from '../services/ai'

const formAwal = {
  namaPasien: '',
  noHp: '',
  dokter: '',
  tanggal: '',
  jam: '',
  keluhan: '',
}

function FormJanjiTemu({
  daftarDokter,
  onTambah,
  janjiDiedit,
  onUbah,
  onBatalUbah,
}) {
  const [form, setForm] = useState(formAwal)
  const [keluhanAi, setKeluhanAi] = useState('')
  const [catatanAi, setCatatanAi] = useState('')
  const [loadingAi, setLoadingAi] = useState(false)
  const [errorAi, setErrorAi] = useState('')
  const modeUbah = janjiDiedit !== null

  useEffect(() => {
    if (janjiDiedit) {
      setForm({
        namaPasien: janjiDiedit.namaPasien,
        noHp: janjiDiedit.noHp,
        dokter: janjiDiedit.dokter,
        tanggal: new Date(janjiDiedit.tanggal).toISOString().slice(0, 10),
        jam: janjiDiedit.jam.replace('.', ':'),
        keluhan: janjiDiedit.keluhan,
      })
      setCatatanAi('')
      setErrorAi('')
    } else {
      setForm(formAwal)
    }
  }, [janjiDiedit])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleBantuIsi() {
    if (keluhanAi.trim().length < 5) {
      setErrorAi('Tulis keluhan dulu (minimal 5 karakter) supaya bisa dibantu AI.')
      return
    }

    setLoadingAi(true)
    setErrorAi('')

    try {
      const saran = await mintaSaranBooking(keluhanAi.trim())

      // Hasil AI cuma ngisi draf form, belum disimpan ke database.
      setForm((formSebelum) => ({
        ...formSebelum,
        dokter: saran.dokterSaran || formSebelum.dokter,
        keluhan: saran.ringkasanKeluhan || formSebelum.keluhan,
      }))
      setCatatanAi(saran.catatan || '')
    } catch (err) {
      setErrorAi(err.message || 'Gagal meminta saran AI')
    } finally {
      setLoadingAi(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const berhasil = modeUbah
      ? await onUbah(janjiDiedit.id, form)
      : await onTambah(form)

    if (berhasil) {
      setForm(formAwal)
      setKeluhanAi('')
      setCatatanAi('')
      setErrorAi('')
    }
  }

  return (
    <form className="form-janji" onSubmit={handleSubmit}>
      <h2>{modeUbah ? 'Ubah Janji Temu' : 'Buat Janji Temu'}</h2>

      <div className="ai-draft">
        <div className="ai-draft-atas">
          <div>
            <p className="ai-draft-judul">Bantu isi draf dari keluhan (AI)</p>
            <p className="ai-draft-ket">
              Draf dari AI, periksa dulu sebelum disimpan. Data baru masuk kalau kamu klik
              tombol simpan/tambah.
            </p>
          </div>
        </div>
        <label htmlFor="keluhanAi">Keluhan awal</label>
        <textarea
          id="keluhanAi"
          name="keluhanAi"
          rows="2"
          placeholder="Contoh: anak saya demam 3 hari, batuk pilek, dan mual"
          value={keluhanAi}
          onChange={(event) => setKeluhanAi(event.target.value)}
        />
        <div className="ai-draft-aksi">
          <button
            type="button"
            className="tombol-ai"
            onClick={handleBantuIsi}
            disabled={loadingAi}
          >
            {loadingAi ? 'Meminta saran...' : 'Bantu isi draf'}
          </button>
        </div>
        {errorAi && <p className="ai-draft-error">{errorAi}</p>}
        {catatanAi && (
          <p className="ai-draft-catatan">
            <strong>Catatan AI:</strong> {catatanAi}
          </p>
        )}
      </div>

      <div className="form-baris">
        <label htmlFor="namaPasien">Nama Pasien</label>
        <input
          id="namaPasien"
          name="namaPasien"
          type="text"
          placeholder="Nama lengkap pasien"
          value={form.namaPasien}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-baris">
        <label htmlFor="noHp">No. HP</label>
        <input
          id="noHp"
          name="noHp"
          type="text"
          placeholder="08xxxxxxxxxx"
          value={form.noHp}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-baris">
        <label htmlFor="dokter">Dokter</label>
        <select
          id="dokter"
          name="dokter"
          value={form.dokter}
          onChange={handleChange}
          required
        >
          <option value="">Pilih dokter</option>
          {daftarDokter.map((dokter) => (
            <option key={dokter.id} value={dokter.nama}>
              {dokter.nama} - {dokter.spesialis}
            </option>
          ))}
        </select>
      </div>
      <div className="form-sejajar">
        <div className="form-baris">
          <label htmlFor="tanggal">Tanggal</label>
          <input
            id="tanggal"
            name="tanggal"
            type="date"
            value={form.tanggal}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-baris">
          <label htmlFor="jam">Jam</label>
          <input
            id="jam"
            name="jam"
            type="time"
            value={form.jam}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="form-baris">
        <label htmlFor="keluhan">Keluhan</label>
        <textarea
          id="keluhan"
          name="keluhan"
          rows="3"
          placeholder="Keluhan pasien"
          value={form.keluhan}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-aksi">
        <button type="submit" className="tombol-tambah">
          {modeUbah ? 'Simpan Perubahan' : 'Tambah'}
        </button>
        {modeUbah && (
          <button type="button" className="tombol-batal" onClick={onBatalUbah}>
            Batal
          </button>
        )}
      </div>
    </form>
  )
}

export default FormJanjiTemu
