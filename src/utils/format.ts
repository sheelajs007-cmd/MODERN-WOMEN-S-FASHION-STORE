export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;

export const FREE_SHIPPING_THRESHOLD = 3999;
export const STANDARD_SHIPPING_FEE = 199;

export const SIZE_GUIDE_ROWS = [
  { size: 'XS', bust: '32"', waist: '25"', hips: '35"', uk: '6' },
  { size: 'S', bust: '34"', waist: '27"', hips: '37"', uk: '8' },
  { size: 'M', bust: '36"', waist: '29"', hips: '39"', uk: '10' },
  { size: 'L', bust: '38"', waist: '31"', hips: '41"', uk: '12' },
  { size: 'XL', bust: '40"', waist: '34"', hips: '43.5"', uk: '14' },
  { size: 'XXL', bust: '43"', waist: '37"', hips: '46.5"', uk: '16' },
];
