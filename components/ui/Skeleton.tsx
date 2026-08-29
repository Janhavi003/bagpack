interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ className = '', style }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`.trim()}
      aria-hidden="true"
      style={style}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="dashboard-skeleton" aria-busy="true" aria-label="Loading">
      <div className="welcome">
        <div>
          <Skeleton style={{ width: 120, height: 14, marginBottom: 12 }} />
          <Skeleton style={{ width: 280, height: 32 }} />
        </div>
      </div>
      <div className="stats">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="stat-card" style={{ height: 110 }} />
        ))}
      </div>
      <div className="list-grid">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="list-card" style={{ height: 180 }} />
        ))}
      </div>
    </div>
  );
}

export function ListSkeleton() {
  return (
    <div className="list-skeleton" aria-busy="true" aria-label="Loading list">
      <Skeleton style={{ width: 240, height: 36, marginBottom: 16 }} />
      <Skeleton style={{ height: 72, marginBottom: 24, borderRadius: 18 }} />
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton
          key={i}
          style={{ height: 120, marginBottom: 14, borderRadius: 18 }}
        />
      ))}
    </div>
  );
}
