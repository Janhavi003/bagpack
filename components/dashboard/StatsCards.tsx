import {
  Briefcase,
  ClipboardList,
  Luggage,
  TrendingUp,
} from 'lucide-react';

interface StatsCardsProps {
  totalLists: number;
  itemsPacked: number;
  activeTrips: number;
  packingProgress: number;
}

const STATS = [
  {
    key: 'totalLists' as const,
    label: 'Total Lists',
    hint: 'Saved packing lists',
    icon: ClipboardList,
  },
  {
    key: 'itemsPacked' as const,
    label: 'Items Packed',
    hint: 'Across all lists',
    icon: Luggage,
  },
  {
    key: 'activeTrips' as const,
    label: 'Active Trips',
    hint: 'In progress now',
    icon: Briefcase,
  },
  {
    key: 'packingProgress' as const,
    label: 'Packing Progress',
    hint: 'Overall completion',
    icon: TrendingUp,
    suffix: '%',
  },
];

export default function StatsCards(props: StatsCardsProps) {
  return (
    <div className="stats">
      {STATS.map(({ key, label, hint, icon: Icon, suffix }) => (
        <article className="card stat-card" key={key}>
          <div className="stat-top">
            <span className="label">{label}</span>
            <span className="stat-icon">
              <Icon size={15} aria-hidden="true" />
            </span>
          </div>
          <strong>
            {props[key]}
            {suffix ?? ''}
          </strong>
          <span className="stat-hint">{hint}</span>
        </article>
      ))}
    </div>
  );
}
