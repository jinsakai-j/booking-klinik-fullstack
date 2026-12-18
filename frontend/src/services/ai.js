import { API_URL } from './api'
import { ambilToken } from './auth'

const BASE_URL = `${API_URL}/ai`

function headerRequest() {
  const token = ambilToken()

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function bacaRespons(response) {
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const pesan = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message

    const error = new Error(
      pesan || 'Terjadi kesalahan saat menghubungi layanan AI',
    )
    error.status = response.status
    throw error
  }

  return data
}

export async function mintaSaranBooking(keluhan) {
  const response = await fetch(`${BASE_URL}/saran-booking`, {
    method: 'POST',
    headers: headerRequest(),
    body: JSON.stringify({ keluhan }),
  })

  return bacaRespons(response)
}
