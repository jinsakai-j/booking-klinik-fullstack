function Header({ judul, subjudul, peran, nama }) {
  const labelPeran = peran === 'staf' ? 'Staf Klinik' : 'Pasien'

  return (
    <header className="header">
      <div className="header-brand">
        <span className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <div className="header-copy">
          <p className="header-eyebrow">Klinik Sejahtera</p>
          <h1>{judul}</h1>
          <p className="header-subjudul">{subjudul}</p>
        </div>
      </div>

      <div className="header-sisi">
        <span className={`role-pill role-${peran}`}>
          <span className="role-dot" />
          {labelPeran}
        </span>
        <span className="header-sapa">Halo, {nama}</span>
      </div>
    </header>
  )
}

export default Header
