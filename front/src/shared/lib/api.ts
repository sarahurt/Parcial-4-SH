/**
 * UTILIDADES DE FECHA
 * -------------------
 * El backend manda las fechas como texto "YYYY-MM-DD" (ej: "2026-06-01").
 * El enunciado pide mostrar el DÍA (Monday) y la FECHA (June 1, 2026).
 */

/**
 * Convierte "2026-06-01" en un objeto Date a la medianoche LOCAL.
 *
 * TRAMPA IMPORTANTE: new Date("2026-06-01") lo interpreta como medianoche en UTC (Londres).
 * Colombia está en UTC-5, así que serían las 7 p.m. del 31 de mayo → mostraría "Sunday".
 * Al agregar "T00:00:00" (sin la Z al final) JavaScript lo toma como hora local y queda bien.
 *
 * No se exporta (no tiene `export`) porque solo se usa dentro de este archivo.
 */
function toLocalDate(date: string): Date {
    return new Date(`${date}T00:00:00`); // template string: arma "2026-06-01T00:00:00"
}

/**
 * Devuelve el nombre del día en inglés, ej: "Monday".
 * toLocaleDateString('en-US', { weekday: 'long' }) → día completo en inglés.
 * (weekday: 'short' daría "Mon").
 */
export function getDayName(date: string): string {
    return toLocalDate(date).toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Devuelve la fecha legible en inglés, ej: "June 1, 2026".
 * year: 'numeric' → 2026 | month: 'long' → June | day: 'numeric' → 1
 */
export function formatDate(date: string): string {
    return toLocalDate(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
