import { describe, expect, it } from 'vitest'
import {
  filterJanjiTemu,
  hitungRingkasanJanji,
  validasiFormJanji,
} from './janjiTemu'

describe('hitungRingkasanJanji', () => {
  it('menghitung total, konfirmasi, dan menunggu dengan benar', () => {
    // Arrange
    const daftar = [
      { id: 1, status: 'Konfirmasi' },
      { id: 2, status: 'Menunggu' },
      { id: 3, status: 'Konfirmasi' },
    ]

    // Act
    const hasil = hitungRingkasanJanji(daftar)

    // Assert
    expect(hasil).toEqual({ total: 3, konfirmasi: 2, menunggu: 1 })
  })

  it('mengembalikan nol semua kalau daftar kosong', () => {
    // Arrange
    const daftar = []

    // Act
    const hasil = hitungRingkasanJanji(daftar)

    // Assert
    expect(hasil).toEqual({ total: 0, konfirmasi: 0, menunggu: 0 })
  })

  it('status yang tidak dikenal tetap masuk total tapi tidak masuk kategori', () => {
    // Arrange
    const daftar = [
      { id: 1, status: 'Batal' },
      { id: 2, status: 'Menunggu' },
    ]

    // Act
    const hasil = hitungRingkasanJanji(daftar)

    // Assert
    expect(hasil).toEqual({ total: 2, konfirmasi: 0, menunggu: 1 })
  })
})

describe('validasiFormJanji', () => {
  const formValid = {
    namaPasien: 'Rani Puspitasari',
    noHp: '081234567890',
    dokter: 'dr. Amira Larasati, Sp.A',
    tanggal: '2026-12-10',
    jam: '09.00',
    keluhan: 'Demam tiga hari',
  }

  it('meloloskan data yang sudah benar', () => {
    // Arrange
    const form = { ...formValid }

    // Act
    const hasil = validasiFormJanji(form)

    // Assert
    expect(hasil.valid).toBe(true)
    expect(hasil.errors).toEqual({})
  })

  it('menolak form kosong dan memberi pesan error tiap field', () => {
    // Arrange
    const form = {
      namaPasien: '',
      noHp: '',
      dokter: '',
      tanggal: '',
      jam: '',
      keluhan: '',
    }

    // Act
    const hasil = validasiFormJanji(form)

    // Assert
    expect(hasil.valid).toBe(false)
    expect(hasil.errors.namaPasien).toBeTruthy()
    expect(hasil.errors.noHp).toBeTruthy()
    expect(hasil.errors.dokter).toBeTruthy()
    expect(hasil.errors.tanggal).toBeTruthy()
    expect(hasil.errors.jam).toBeTruthy()
    expect(hasil.errors.keluhan).toBeTruthy()
  })

  it('menolak nomor HP yang formatnya tidak valid', () => {
    // Arrange
    const form = { ...formValid, noHp: '12345' }

    // Act
    const hasil = validasiFormJanji(form)

    // Assert
    expect(hasil.valid).toBe(false)
    expect(hasil.errors.noHp).toMatch(/08/)
  })
})

describe('filterJanjiTemu', () => {
  const daftar = [
    {
      id: 1,
      namaPasien: 'Rani Puspitasari',
      dokter: 'dr. Amira Larasati, Sp.A',
      keluhan: 'Demam tiga hari',
    },
    {
      id: 2,
      namaPasien: 'Dimas Prakoso',
      dokter: 'dr. Budi Santoso, Sp.PD',
      keluhan: 'Batuk pilek',
    },
  ]

  it('menemukan janji temu berdasarkan nama pasien tanpa peduli huruf besar kecil', () => {
    // Arrange
    const kataKunci = 'rani'

    // Act
    const hasil = filterJanjiTemu(daftar, kataKunci)

    // Assert
    expect(hasil).toHaveLength(1)
    expect(hasil[0].namaPasien).toBe('Rani Puspitasari')
  })

  it('mengembalikan daftar asli kalau kata kunci kosong', () => {
    // Arrange
    const kataKunci = '   '

    // Act
    const hasil = filterJanjiTemu(daftar, kataKunci)

    // Assert
    expect(hasil).toBe(daftar)
    expect(hasil).toHaveLength(2)
  })

  it('mengembalikan array kosong kalau tidak ada yang cocok', () => {
    // Arrange
    const kataKunci = 'gigi'

    // Act
    const hasil = filterJanjiTemu(daftar, kataKunci)

    // Assert
    expect(hasil).toEqual([])
  })
})
