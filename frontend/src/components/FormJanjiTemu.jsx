import { useEffect, useState } from 'react'
import { mintaSaranBooking } from '../services/ai'

function formAwal(namaPasien = '') {
  return {
    namaPasien,
    noHp: '',
    dokter: '',
    tanggal: '',
    jam: '',
    keluhan: '',
  }
}

function FormJanjiTemu({
  daftarDokter,
  onTambah,
  janjiDiedit,
  onUbah,
  onBatalUbah,
  namaPasienAwal = '',
  adalahStaf = false,
}) {
  const [form, setForm] = useState(() => formAwal(namaPasienAwal))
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
      setForm(formAwal(namaPasienAwal))
    }
  }, [janjiDiedit, namaPasienAwal])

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
      setForm(formAwal(namaPasienAwal))
      setKeluhanAi('')
      setCatatanAi('')
      setErrorAi('')
    }
  }

  return (
    <section className="form-janji">
      <div className="form-kepala">
        <div>
          <p className="bagian-eyebrow">Reservasi</p>
          <h2>{modeUbah ? 'Ubah Janji Temu' : 'Buat Janji Temu'}</h2>
          <p className="form-subjudul">
            {adalahStaf
              ? 'Buat janji atas nama pasien. Status bisa kamu konfirmasi setelahnya.'
              : 'Isi data di bawah, atau pakai asisten AI kalau belum yakin pilih dokter.'}
          </p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="ai-draft">
          <div className="ai-draft-atas">
            <span className="ai-ikon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="m18 16 .8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16Z" fill="currentColor" />
              </svg>
            </span>
            <div>
              <p className="ai-draft-judul">Asisten draf AI</p>
              <p className="ai-draft-ket">
                Ceritakan keluhan apa adanya. AI akan menyarankan dokter dan
                merangkai keluhan jadi draf.
              </p>
            </div>
          </div>

          <label htmlFor="keluhanAi">Keluhan awal</label>
          <textarea
            id="keluhanAi"
            name="keluhanAi"
            rows="4"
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
          <p className="ai-draft-aman">
            Draf belum tersimpan. Periksa dulu lalu klik{' '}
            <strong>{modeUbah ? 'Simpan Perubahan' : 'Tambah'}</strong> sendiri.
          </p>
        </div>

        <div className="form-isian">
          <div className="form-baris">
            <label htmlFor="namaPasien">Nama pasien</label>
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
            <label htmlFor="noHp">Nomor HP</label>
            <input
              id="noHp"
              name="noHp"
              type="tel"
              placeholder="08xxxxxxxxxx"
              value={form.noHp}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-sejajar">
            <div className="form-baris form-baris-lebar">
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
              placeholder="Tulis keluhan pasien..."
              value={form.keluhan}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-aksi">
            <button type="submit" className="tombol-tambah">
              {modeUbah ? 'Simpan Perubahan' : 'Tambah Janji'}
            </button>
            {modeUbah && (
              <button type="button" className="tombol-batal" onClick={onBatalUbah}>
                Batal
              </button>
            )}
          </div>
        </div>
      </form>
    </section>
  )
}

export default FormJanjiTemu
