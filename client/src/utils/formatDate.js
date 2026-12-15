const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseIsoDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const match = ISO_DATE_REGEX.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const constructed = new Date(year, month - 1, day);
  if (
    constructed.getFullYear() !== year ||
    constructed.getMonth() !== month - 1 ||
    constructed.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function isValidIsoDate(dateStr) {
  return parseIsoDate(dateStr) !== null;
}

export function formatDate(dateStr, options = {}) {
  const parsed = parseIsoDate(dateStr);
  if (!parsed) return dateStr || '';
  const { long = true } = options;
  const monthName = long ? MONTHS_LONG[parsed.month - 1] : MONTHS_SHORT[parsed.month - 1];
  return `${monthName} ${parsed.day}, ${parsed.year}`;
}

export function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isDateOnOrAfter(dateStr, referenceIso) {
  if (!isValidIsoDate(dateStr)) return false;
  return dateStr >= referenceIso;
}

export function isDateOnOrBefore(dateStr, referenceIso) {
  if (!isValidIsoDate(dateStr)) return false;
  return dateStr <= referenceIso;
}
