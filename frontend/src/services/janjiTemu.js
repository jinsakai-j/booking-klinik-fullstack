import { API_URL } from './api'
import { ambilToken } from './auth'

const BASE_URL = `${API_URL}/janji-temu`

function headerRequest() {
  const token = ambilToken()

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function bacaRespons(response) {
  const data = await response.json()

  if (!response.ok) {
    const pesan = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message

    const error = new Error(
      pesan || 'Terjadi kesalahan saat menghubungi server',
    )
    error.status = response.status
    throw error
  }

  return data
}

export async function ambilSemuaJanjiTemu() {
  const response = await fetch(BASE_URL, { headers: headerRequest() })
  return bacaRespons(response)
}

export async function tambahJanjiTemu(janjiBaru) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: headerRequest(),
    body: JSON.stringify(janjiBaru),
  })

  return bacaRespons(response)
}

export async function ubahJanjiTemu(id, perubahan) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: headerRequest(),
    body: JSON.stringify(perubahan),
  })

  return bacaRespons(response)
}

export async function konfirmasiJanjiTemu(id) {
  const response = await fetch(`${BASE_URL}/${id}/status`, {
    method: 'PATCH',
    headers: headerRequest(),
    body: JSON.stringify({ status: 'Konfirmasi' }),
  })

  return bacaRespons(response)
}

export async function hapusJanjiTemu(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: headerRequest(),
  })

  return bacaRespons(response)
}
