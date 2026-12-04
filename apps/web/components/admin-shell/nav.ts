import { SECTIONS, type Section } from '@easyrender/core/admin-analytics/helpers';
import {
  Activity,
  CircleDollarSign,
  FlaskConical,
  Funnel,
  Gift,
  HeartPulse,
  Images,
  LayoutDashboard,
  type LucideIcon,
  Target,
  UserRoundSearch,
  Users,
} from 'lucide-react';

export type AdminNavKey = Section | 'renderGallery' | 'customers' | 'giftCredits' | 'experiments';

export type AdminNavItem = {
  key: AdminNavKey;
  href: string;
  icon: LucideIcon;
  // Analytics reports share one date range, so moving between them keeps the filters.
  isReport: boolean;
};

const REPORT_ICONS: Record<Section, LucideIcon> = {
  overview: LayoutDashboard,
  revenue: CircleDollarSign,
  attribution: Target,
  funnel: Funnel,
  product: Activity,
  icp: UserRoundSearch,
  health: HeartPulse,
};

// The admin's destinations. The rail (desktop) and the bottom bar (phones) read this list, so a new
// page is added in one place. Labels live in messages under AdminAnalytics.labels.
export const ADMIN_NAV: readonly AdminNavItem[] = [
  ...SECTIONS.map((key) => ({
    key,
    href: key === 'overview' ? '/admin/analytics' : `/admin/analytics/${key}`,
    icon: REPORT_ICONS[key],
    isReport: true,
  })),
  { key: 'renderGallery', href: '/admin/renders', icon: Images, isReport: false },
  { key: 'customers', href: '/admin/customers', icon: Users, isReport: false },
  { key: 'giftCredits', href: '/admin/gift-credits', icon: Gift, isReport: false },
  { key: 'experiments', href: '/admin/experiments', icon: FlaskConical, isReport: false },
];

// The phone bar has room for five: four destinations and a menu with the rest.
export const ADMIN_BAR_KEYS: readonly AdminNavKey[] = [
  'overview',
  'revenue',
  'customers',
  'renderGallery',
];

export const isActiveAdminPath = (pathname: string, item: AdminNavItem) =>
  item.key === 'overview'
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
