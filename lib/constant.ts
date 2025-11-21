import { ChartArea, LayoutDashboard } from 'lucide-react';

export const MENU_ITEMS = [
  {
    title: 'Home',
    href: '/',
    icon: LayoutDashboard
  },
  {
    title: 'Health Check',
    href: '/healthz',
    icon: ChartArea
  }
] as const;
