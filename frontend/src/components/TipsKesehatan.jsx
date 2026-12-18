const daftarTips = [
  {
    judul: 'Cukupi cairan',
    isi: 'Minum air putih secukupnya sepanjang hari, terutama saat cuaca panas atau saat demam.',
  },
  {
    judul: 'Catat gejala',
    isi: 'Tulis kapan keluhan mulai, seberapa sering, dan apa yang membuatnya bertambah atau berkurang.',
  },
  {
    judul: 'Datang tepat waktu',
    isi: 'Hadir 10 menit sebelum jadwal agar pendaftaran dan pemeriksaan bisa berjalan lancar.',
  },
]

function TipsKesehatan() {
  return (
    <section className="tips-kesehatan">
      <div className="tips-kepala">
        <span className="tips-badge">Tips</span>
        <div>
          <h2>Sebelum ke klinik</h2>
          <p className="tips-subjudul">Persiapan kecil yang bisa membantu pemeriksaan.</p>
        </div>
      </div>

      <div className="tips-list">
        {daftarTips.map((tips, indeks) => (
          <article key={tips.judul} className="tips-card">
            <span className="tips-nomor">{String(indeks + 1).padStart(2, '0')}</span>
            <h3>{tips.judul}</h3>
            <p>{tips.isi}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TipsKesehatan
