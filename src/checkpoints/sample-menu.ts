import type { VendorMenu } from '../lib/menu';

const meal = (id: string, name: string, priceFcfa: number, spicy: boolean) => ({
  id,
  type: 'Meal' as const,
  name,
  priceFcfa,
  available: true,
  portion: 'SINGLE' as const,
  spicy,
  servedHot: true,
});

export const sampleMenu: VendorMenu = {
  vendor: {
    id: 'v1',
    name: 'Chez Maman Suzanne',
    kind: 'tourne-dos (eatery)',
    phone: '671497096',
    opensAt: '06:30',
    closesAt: '21:00',
  },
  market: { id: 'm1', name: 'Marché de Mboppi', quarter: 'Mboppi' },
  items: [
    meal('1', 'Ndolè plantain', 1500, true),
    meal('2', 'Eru et water-fufu', 1200, false),
    meal('3', 'Koki et plantain', 800, false),
    meal('4', 'Poulet pimenté', 2000, true),
  ],
};