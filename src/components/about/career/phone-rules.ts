// Phone rules for the career application form. Shared by the form (JobDetail)
// and the API route, so the browser and the server check numbers the same way.

export type PhoneRule = {
  code: string
  label: string
  /** Allowed lengths of the national number, without the country code or a leading 0. */
  lengths: number[]
  /** Example shown as the input placeholder. */
  placeholder: string
}

export const PHONE_RULES: PhoneRule[] = [
  { code: '+971', label: 'UAE', lengths: [8, 9], placeholder: '5x xxx xxxx' },
  { code: '+966', label: 'KSA', lengths: [8, 9], placeholder: '5x xxx xxxx' },
  { code: '+965', label: 'Kuwait', lengths: [8], placeholder: 'xxxx xxxx' },
  { code: '+974', label: 'Qatar', lengths: [8], placeholder: 'xxxx xxxx' },
  { code: '+968', label: 'Oman', lengths: [8], placeholder: 'xxxx xxxx' },
  { code: '+973', label: 'Bahrain', lengths: [8], placeholder: 'xxxx xxxx' },
  { code: '+91', label: 'India', lengths: [10], placeholder: '98xxx xxxxx' },
]

/** The country code a job's form starts on, from the job's country. */
const DEFAULT_CODE_BY_COUNTRY: Record<string, string> = {
  'United Arab Emirates': '+971',
  India: '+91',
}

export function defaultPhoneCode(country: string) {
  return DEFAULT_CODE_BY_COUNTRY[country] ?? '+971'
}

export function getPhoneRule(code: string) {
  return PHONE_RULES.find((rule) => rule.code === code)
}

/**
 * Returns the national number as digits only, or null when it does not fit the
 * country. Spaces, dashes, dots and brackets are ignored; a repeated country code
 * (+91 / 0091 / 91 typed in the number box) or a leading 0 is removed.
 */
export function normalizePhone(code: string, phone: string): string | null {
  const rule = getPhoneRule(code)
  if (!rule || !/^[\d\s().+-]{4,30}$/.test(phone)) return null
  let digits = phone.replace(/\D/g, '')
  const cc = code.slice(1)
  const max = Math.max(...rule.lengths)
  if (digits.startsWith('00' + cc) && digits.length - cc.length - 2 >= Math.min(...rule.lengths)) digits = digits.slice(cc.length + 2)
  else if (digits.startsWith(cc) && digits.length > max) digits = digits.slice(cc.length)
  if (digits.startsWith('0')) digits = digits.slice(1)
  if (!rule.lengths.includes(digits.length) || digits.startsWith('0')) return null
  return digits
}

export function phoneLengthHint(code: string) {
  const rule = getPhoneRule(code)
  if (!rule) return 'Please enter a valid phone number.'
  const n = rule.lengths.join(' or ')
  return `Please enter a valid ${rule.label} phone number (${n} digits after ${rule.code}).`
}
