// Alamat API diambil dari VITE_API_URL saat build.
// Kalau belum diisi (misal jalan lokal), tetap pakai localhost.
const mentah = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const API_URL = mentah.replace(/\/+$/, '')
