const ikon = {
  total: (
    <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  ),
  konfirmasi: (
    <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  menunggu: (
    <>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
}

function RingkasanJanji({ ringkasan }) {
  const items = [
    { kunci: 'total', label: 'Total Janji', nilai: ringkasan.total, kelas: 'total' },
    {
      kunci: 'konfirmasi',
      label: 'Terkonfirmasi',
      nilai: ringkasan.konfirmasi,
      kelas: 'konfirmasi',
    },
    {
      kunci: 'menunggu',
      label: 'Menunggu',
      nilai: ringkasan.menunggu,
      kelas: 'menunggu',
    },
  ]

  return (
    <section className="ringkasan" aria-label="Ringkasan janji temu">
      {items.map((item) => (
        <div key={item.kunci} className={`ringkasan-item ringkasan-${item.kelas}`}>
          <span className={`ringkasan-ikon ringkasan-ikon-${item.kelas}`}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {ikon[item.kunci]}
            </svg>
          </span>
          <div>
            <span className="ringkasan-label">{item.label}</span>
            <span className="ringkasan-angka">{item.nilai}</span>
          </div>
        </div>
      ))}
    </section>
  )
}

export default RingkasanJanji
