import KartuJanjiTemu from './KartuJanjiTemu'

function DaftarJanji({ daftar, onUbah, onHapus, kataKunci, onCari }) {
  return (
    <section className="daftar-janji">
      <div className="daftar-janji-atas">
        <h2>Daftar Janji Temu</h2>
        <input
          className="input-cari"
          type="search"
          placeholder="Cari nama, dokter, atau keluhan..."
          value={kataKunci}
          onChange={(event) => onCari(event.target.value)}
          aria-label="Cari janji temu"
        />
      </div>

      {daftar.length === 0 ? (
        <p className="data-kosong">Belum ada data janji temu yang cocok</p>
      ) : (
        daftar.map((janji) => (
          <KartuJanjiTemu
            key={janji.id}
            janji={janji}
            onUbah={onUbah}
            onHapus={onHapus}
          />
        ))
      )}
    </section>
  )
}

export default DaftarJanji
