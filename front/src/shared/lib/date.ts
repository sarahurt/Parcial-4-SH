

function toLocalDate(date: string): Date {
    return new Date(`${date}T00:00:00`); // template string: arma "2026-06-01T00:00:00"
}

export function getDayName(date: string): string {
    return toLocalDate(date).toLocaleDateString('en-US', { weekday: 'long' });
}

export function formatDate(date: string): string {
    return toLocalDate(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
