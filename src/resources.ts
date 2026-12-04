// One category for every original destination; navigation and search still use data.ts.
export const resourceCategories = ['Academic tools', 'Campus services', 'Offices & support', 'Policies & rights'] as const
export function resourceCategory(label: string): typeof resourceCategories[number] {
  if (/consumer|privacy|policies/i.test(label)) return 'Policies & rights'
  if (/dining|housing|id cards|health services/i.test(label)) return 'Campus services'
  if (/directory|student affairs|financial services|registrar|international|plaid|hub forms/i.test(label)) return 'Offices & support'
  return 'Academic tools'
}
