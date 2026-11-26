import Link from 'next/link';
import { notFound } from 'next/navigation';
import { moviesService } from '@/services/movies.service';
import { };
import { Bike } from '@/types/Bike'

/**
 * PÁGINA DE HORARIOS → ruta dinámica /movies/[movieId]
 * ----------------------------------------------------
 * Requerimiento 2: al hacer clic en una película, mostrar sus horarios con DÍA y FECHA.
 *
 * RUTA DINÁMICA: la carpeta se llama [movieId] (con corchetes) → acepta /movies/1, /movies/2, etc.
 * El nombre entre corchetes DEBE ser igual al que se usa en params ({ movieId }).
 *
 * En Next 15/16 `params` es una PROMISE → hay que hacer `await params`,
 * y por eso la función tiene que ser `async`.
 */
export default async function MovieDetailPage({
    params,
}: {
    params: Promise<{ movieId: string }>;
}) {
    // Sacamos el id de la URL. Ej: en /movies/2 → movieId = "2"
    const { movieId } = await params;

    let movie: Movie;
    try {
        // GET /movies/:id → trae la película y sus screenings
        movie = await moviesService.getById(movieId);
    } catch {
        // Si el id no existe (ej: /movies/400) el backend responde 404 → mostramos página 404
        notFound();
    }

    // ?? [] → si screenings viene undefined, usamos una lista vacía para que .map no falle
    const screenings = movie.screenings ?? [];

    return (
        <section className="space-y-6">
            {/* btn-ghost: botón sin fondo (DaisyUI) */}
            <Link href="/" className="btn btn-ghost btn-sm">
                ← Back to movies
            </Link>

            {/* Información de la película */}
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">{movie.title}</h1>
                <div className="flex flex-wrap gap-2">
                    <span className="badge badge-primary">{movie.genre}</span>
                    <span className="badge badge-ghost">{movie.duration} min</span>
                </div>
                <p className="text-base-content/70">{movie.description}</p>
            </div>

            <h2 className="text-2xl font-semibold">Screenings</h2>

            {screenings.length === 0 && <p>This movie has no screenings yet.</p>}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Mismo patrón que la página principal: lista → .map() → key única */}
                {screenings.map((screening) => (
                    <div key={screening.id} className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            {/* DÍA (ej: Monday) y FECHA (ej: June 1, 2026) → lo pide el enunciado */}
                            <h3 className="card-title">{getDayName(screening.date)}</h3>
                            <p className="text-base-content/70">{formatDate(screening.date)}</p>
                            <p>
                                <span className="font-semibold">{screening.startTime}</span> ·{' '}
                                {screening.room}
                            </p>
                            <div className="card-actions justify-end">
                                {/* Lleva a la página de asientos de ESTA función: /reservations/s1 */}
                                <Link
                                    href={`/reservations/${screening.id}`}
                                    className="btn btn-primary btn-sm"
                                >
                                    Choose seats
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
