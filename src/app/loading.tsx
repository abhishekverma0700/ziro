export default function Loading() {
  return <main className="page-wrap loading-page"><div className="skeleton skeleton-kicker" /><div className="skeleton skeleton-title" /><div className="skeleton skeleton-copy" /><div className="skeleton-card-grid">{[1, 2, 3].map((item) => <div className="skeleton-card" key={item}><div className="skeleton skeleton-photo" /><div className="skeleton skeleton-copy" /><div className="skeleton skeleton-line" /></div>)}</div></main>;
}
