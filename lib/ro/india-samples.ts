import type { RoMockPerson } from './visuals'

function row(name: string, area: string, open = false, address?: string): RoMockPerson {
  return {
    name,
    area,
    model: open ? 'Sample RO under-sink' : 'Sample RO 8-stage',
    due: open ? '4 Nov 2025' : '18 Jan 2026',
    amcEnd: open ? '3 Feb 2026' : '17 Jun 2026',
    amount: open ? '₹2,700' : '₹3,400',
    renewal: false,
    openRequest: open,
    address,
  }
}

/** Fictional names for the sample illustrations. Not customers. */
export const INDIA_SAMPLES: Record<string, readonly RoMockPerson[]> = {
  bengaluru: [row('Asha Rao', 'Jayanagar, Bengaluru', false, '12 Sample Cross, Jayanagar, Bengaluru'), row('Nikhil Reddy', 'Whitefield, Bengaluru'), row('Meera Iyer', 'Malleshwaram, Bengaluru', true)],
  hyderabad: [row('Sana Khan', 'Banjara Hills, Hyderabad', false, '8 Sample Road, Banjara Hills, Hyderabad'), row('Vikram Reddy', 'Gachibowli, Hyderabad'), row('Farooq Ali', 'Secunderabad', true)],
  mumbai: [row('Neha Shah', 'Andheri West, Mumbai', false, '4 Sample Society, Andheri West, Mumbai'), row('Rohit Patil', 'Thane'), row('Fatima Qureshi', 'Ghatkopar, Mumbai', true)],
  pune: [row('Anjali Deshpande', 'Kothrud, Pune', false, '15 Sample Lane, Kothrud, Pune'), row('Sagar Joshi', 'Hinjewadi, Pune'), row('Pooja Kulkarni', 'Hadapsar, Pune', true)],
  'delhi-ncr': [row('Ritika Malhotra', 'Lajpat Nagar, Delhi', false, '6 Sample Block, Lajpat Nagar, Delhi'), row('Aman Gupta', 'Noida Sector 62'), row('Harpreet Kaur', 'Gurugram', true)],
  ahmedabad: [row('Krishna Patel', 'Navrangpura, Ahmedabad', false, '9 Sample Society, Navrangpura, Ahmedabad'), row('Hardik Shah', 'Bopal, Ahmedabad'), row('Nidhi Mehta', 'Naroda, Ahmedabad', true)],
  jaipur: [row('Pooja Sharma', 'C-Scheme, Jaipur', false, '3 Sample Lane, C-Scheme, Jaipur'), row('Rahul Singh', 'Vaishali Nagar, Jaipur'), row('Imran Qureshi', 'Mansarovar, Jaipur', true)],
  lucknow: [row('Shreya Tiwari', 'Gomti Nagar, Lucknow', false, '11 Sample Apartment, Gomti Nagar, Lucknow'), row('Aditya Verma', 'Hazratganj, Lucknow'), row('Zoya Khan', 'Aliganj, Lucknow', true)],
  kolkata: [row('Arpita Banerjee', 'Salt Lake, Kolkata', false, '7 Sample Block, Salt Lake, Kolkata'), row('Sourav Das', 'Garia, Kolkata'), row('Ruma Ghosh', 'Howrah', true)],
  kochi: [row('Anju Nair', 'Edappally, Kochi', false, '2 Sample Road, Edappally, Kochi'), row('Joseph Mathew', 'Kakkanad, Kochi'), row('Fathima Basheer', 'Fort Kochi', true)],
}
