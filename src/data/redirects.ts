export interface RedirectRule {
  from: string;
  to: string;
  status: 301 | 302;
}

export const redirectsList: RedirectRule[] = [
  { from: '/index.html', to: '/', status: 301 },
  { from: '/contact', to: '/enquire/', status: 301 },
  { from: '/contact/', to: '/enquire/', status: 301 },
  { from: '/quote', to: '/enquire/', status: 301 },
  { from: '/quote/', to: '/enquire/', status: 301 },
  { from: '/products', to: '/collections/kitchens/', status: 301 },
  { from: '/products/', to: '/collections/kitchens/', status: 301 },
  { from: '/pantry', to: '/collections/pantry-larder/', status: 301 },
  { from: '/pantry/', to: '/collections/pantry-larder/', status: 301 },
  { from: '/kitchens', to: '/collections/kitchens/', status: 301 },
  { from: '/kitchens/', to: '/collections/kitchens/', status: 301 },
  { from: '/bathrooms', to: '/collections/bathrooms/', status: 301 },
  { from: '/bathrooms/', to: '/collections/bathrooms/', status: 301 },
  { from: '/coffee-stations', to: '/collections/coffee-stations/', status: 301 },
  { from: '/coffee-stations/', to: '/collections/coffee-stations/', status: 301 },
  { from: '/storage', to: '/collections/fitted-storage/', status: 301 },
  { from: '/storage/', to: '/collections/fitted-storage/', status: 301 }
];
