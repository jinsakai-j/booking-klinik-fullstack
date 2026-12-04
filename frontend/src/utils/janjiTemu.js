// Hitung ringkasan jumlah janji temu berdasarkan status.
// Kontrak: array kosong -> semua nilai 0. Status di luar "Konfirmasi"/"Menunggu"
// tetap dihitung ke total, tapi tidak masuk hitungan konfirmasi/menunggu.
export function hitungRingkasanJanji(daftar) {
  const data = Array.isArray(daftar) ? daftar : []

  return {
    total: data.length,
    konfirmasi: data.filter((janji) => janji.status === 'Konfirmasi').length,
    menunggu: data.filter((janji) => janji.status === 'Menunggu').length,
  }
}

// Validasi data form janji temu sebelum dikirim.
// Kontrak: mengembalikan { valid, errors } dan tidak melempar error.
// valid bernilai true hanya kalau semua field lolos aturan.
export function validasiFormJanji(form) {
  const data = form ?? {}
  const errors = {}

  const nama = String(data.namaPasien ?? '').trim()
  const noHp = String(data.noHp ?? '').trim()
  const dokter = String(data.dokter ?? '').trim()
  const tanggal = String(data.tanggal ?? '').trim()
  const jam = String(data.jam ?? '').trim()
  const keluhan = String(data.keluhan ?? '').trim()

  if (nama.length < 3) {
    errors.namaPasien = 'Nama pasien minimal 3 karakter'
  }

  if (!/^08\d{8,11}$/.test(noHp)) {
    errors.noHp = 'Nomor HP harus diawali 08 dan berisi 10-13 digit'
  }

  if (!dokter) {
    errors.dokter = 'Dokter wajib dipilih'
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
    errors.tanggal = 'Tanggal harus berformat YYYY-MM-DD'
  }

  if (!/^\d{2}[.:]\d{2}$/.test(jam)) {
    errors.jam = 'Jam harus berformat HH.MM atau HH:MM'
  }

  if (keluhan.length < 5) {
    errors.keluhan = 'Keluhan minimal 5 karakter'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

// Filter daftar janji temu berdasarkan kata kunci.
// Kontrak: pencarian case-insensitive di nama pasien, dokter, dan keluhan.
// Kata kunci kosong -> kembalikan daftar asli. Tidak mengubah array asli.
export function filterJanjiTemu(daftar, kataKunci) {
  const data = Array.isArray(daftar) ? daftar : []
  const kunci = String(kataKunci ?? '').trim().toLowerCase()

  if (!kunci) {
    return data
  }

  return data.filter((janji) => {
    const nama = String(janji?.namaPasien ?? '').toLowerCase()
    const dokter = String(janji?.dokter ?? '').toLowerCase()
    const keluhan = String(janji?.keluhan ?? '').toLowerCase()

    return (
      nama.includes(kunci) || dokter.includes(kunci) || keluhan.includes(kunci)
    )
  })
}
