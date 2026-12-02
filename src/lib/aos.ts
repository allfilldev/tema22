/** Animasi masuk saat digulir (AOS). Dipasang sebagai atribut, jadi aman di Server Component. */
export type AosAnimation = 'fade-up' | 'fade' | 'zoom-in' | 'fade-left' | 'fade-right'

/**
 * Atribut AOS untuk satu elemen. `i` = urutan item dalam grid, dipakai untuk jeda bertahap
 * (dibatasi 4 langkah supaya item ke-8 tidak menunggu terlalu lama).
 */
export function aos(i = 0, animation: AosAnimation = 'fade-up') {
  return { 'data-aos': animation, 'data-aos-delay': String((i % 4) * 80) }
}
