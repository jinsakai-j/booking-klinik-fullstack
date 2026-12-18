import KartuJanjiTemu from './KartuJanjiTemu'

function DaftarJanji({
  daftar,
  onUbah,
  onHapus,
  onKonfirmasi,
  kataKunci,
  onCari,
  judul = 'Daftar Janji Temu',
  adalahStaf = false,
}) {
  return (
    <section className="daftar-janji">
      <div className="daftar-janji-atas">
        <div className="daftar-judul">
          <h2>{judul}</h2>
          <span className="jumlah-badge">{daftar.length}</span>
        </div>
        <label className="input-cari-wrap">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            className="input-cari"
            type="search"
            placeholder="Cari nama, dokter, atau keluhan..."
            value={kataKunci}
            onChange={(event) => onCari(event.target.value)}
            aria-label="Cari janji temu"
          />
        </label>
      </div>

      {daftar.length === 0 ? (
        <p className="data-kosong">
          Belum ada janji temu yang cocok. Coba kata kunci lain atau buat janji baru.
        </p>
      ) : (
        <div className="daftar-grid">
          {daftar.map((janji) => (
            <KartuJanjiTemu
              key={janji.id}
              janji={janji}
              onUbah={onUbah}
              onHapus={onHapus}
              onKonfirmasi={onKonfirmasi}
              adalahStaf={adalahStaf}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default DaftarJanji
