import type { RoMockPerson } from './visuals'

/**
 * Fictional names inside the sample illustrations.
 * Captions on the page say they are not customers and not a live account.
 */
export const CITY_SAMPLES: Record<string, readonly RoMockPerson[]> = {
  coimbatore: [
    {
      name: 'Lakshmi Nair',
      area: 'RS Puram, Coimbatore',
      model: 'Sample RO 8-stage',
      due: '12 Jan 2026',
      amcEnd: '11 Apr 2026',
      amount: '₹3,500',
      renewal: false,
      address: '14 Sample Street, RS Puram, Coimbatore',
    },
    {
      name: 'Karthik Raman',
      area: 'Gandhipuram, Coimbatore',
      model: 'Sample RO 10-stage',
      due: '2 Feb 2026',
      amcEnd: '1 Nov 2025',
      amount: '₹4,200',
      renewal: true,
    },
    {
      name: 'Meena Iyer',
      area: 'Peelamedu, Coimbatore',
      model: 'Sample RO under-sink',
      due: '20 Oct 2025',
      amcEnd: '19 Jan 2026',
      amount: '₹2,800',
      renewal: false,
      openRequest: true,
    },
  ],
}
