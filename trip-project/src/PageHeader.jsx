function PageHeader({ variant, title, subtitle, pindah }) {
  return (
    <section className={'page-header page-header-' + variant}>
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p className="lead mb-0">{subtitle}</p>}
        {!subtitle && pindah && (
          <p className="page-crumb">
            <a href="#" onClick={(e) => pindah(e, 'home')}>Home</a>
            <i className="bi bi-chevron-right"></i>
            <span>{title}</span>
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHeader
