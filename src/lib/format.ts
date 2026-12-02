/**
 * Harga rupiah versi pendek, satu-satunya cara menulis harga di situs.
 * 450000 jadi "Rp450rb", 1250000 jadi "Rp1,25jt".
 */
export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000) {
    const jt = (value / 1_000_000).toFixed(2).replace(/\.?0+$/, '').replace('.', ',')
    return `Rp${jt}jt`
  }
  if (value >= 1_000) return `Rp${Math.round(value / 1_000)}rb`
  return `Rp${value}`
}
