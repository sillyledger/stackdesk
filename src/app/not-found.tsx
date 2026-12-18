export default function NotFound() {
  return (
    <div className="page">
      <h1>Page not found</h1>
      <p className="page-subtitle">That page does not exist or has moved.</p>
      <p>
        <a href="/" className="inline">Browse the directory</a>
        {' or '}
        <a href="/categories" className="inline">see all categories</a>.
      </p>
    </div>
  )
}
