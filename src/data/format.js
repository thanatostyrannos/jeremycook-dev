const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2020-05' -> 'May 2020'; null -> 'Present' */
export function monthYear(ym) {
  if (!ym) return 'Present';
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m || m < 1 || m > 12) throw new Error(`Bad date: ${ym}`);
  return `${MONTHS[m - 1]} ${y}`;
}

export function range(start, end) {
  return `${monthYear(start)} – ${monthYear(end)}`;
}
