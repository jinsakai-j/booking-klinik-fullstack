function KartuJanjiTemu({ janji, onUbah, onHapus, onKonfirmasi, adalahStaf }) {
  const kelasStatus =
    janji.status === 'Konfirmasi' ? 'status-konfirmasi' : 'status-menunggu'

  const tanggal = new Date(janji.tanggal).toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className="kartu-janji">
      <div className="kartu-atas">
        <div className="kartu-identitas">
          <span className="kartu-avatar" aria-hidden="true">
            {janji.namaPasien.charAt(0).toUpperCase()}
          </span>
          <div>
            <h3>{janji.namaPasien}</h3>
            <p className="kartu-hp">{janji.noHp}</p>
          </div>
        </div>
        <span className={`status ${kelasStatus}`}>{janji.status}</span>
      </div>

      <div className="kartu-detail">
        <div className="kartu-detail-item">
          <span className="detail-label">Dokter</span>
          <span className="detail-nilai">{janji.dokter}</span>
        </div>
        <div className="kartu-detail-item">
          <span className="detail-label">Jadwal</span>
          <span className="detail-nilai">
            {tanggal} <span className="detail-pemisah">·</span> {janji.jam} WIB
          </span>
        </div>
      </div>

      <p className="kartu-keluhan">{janji.keluhan}</p>

      <div className="kartu-aksi">
        {adalahStaf && janji.status === 'Menunggu' && (
          <button
            type="button"
            className="tombol-konfirmasi"
            onClick={() => onKonfirmasi(janji)}
          >
            Konfirmasi
          </button>
        )}
        <button type="button" className="tombol-ubah" onClick={() => onUbah(janji)}>
          Ubah
        </button>
        <button type="button" className="tombol-hapus" onClick={() => onHapus(janji)}>
          Hapus
        </button>
      </div>
    </article>
  )
}

export default KartuJanjiTemu
