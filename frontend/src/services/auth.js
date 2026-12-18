import { API_URL } from './api'

const BASE_URL = `${API_URL}/auth`
const KUNCI_TOKEN = 'booking_klinik_token'
const KUNCI_USER = 'booking_klinik_user'

async function bacaRespons(response) {
  const data = await response.json()

  if (!response.ok) {
    const pesan = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message

    throw new Error(pesan || 'Terjadi kesalahan saat menghubungi server')
  }

  return data
}

export function ambilToken() {
  return localStorage.getItem(KUNCI_TOKEN)
}

export function ambilUser() {
  const data = localStorage.getItem(KUNCI_USER)

  if (!data) {
    return null
  }

  try {
    const user = JSON.parse(data)

    // Sesi lama belum punya role; anggap sebagai pasien biar nggak crash.
    return user ? { ...user, role: user.role || 'pasien' } : null
  } catch {
    keluar()
    return null
  }
}

export function keluar() {
  localStorage.removeItem(KUNCI_TOKEN)
  localStorage.removeItem(KUNCI_USER)
}

function simpanSesi(data) {
  localStorage.setItem(KUNCI_TOKEN, data.accessToken)
  localStorage.setItem(KUNCI_USER, JSON.stringify(data.user))
  return data.user
}

export async function daftarUser(dataDaftar) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataDaftar),
  })

  return bacaRespons(response)
}

export async function masuk(dataMasuk) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataMasuk),
  })

  const data = await bacaRespons(response)
  return simpanSesi(data)
}
