// connection(): función de Next 16 que obliga a que la página se genere en CADA visita.
import { connection } from 'next/server';
import { bikeService } from './service/Bike.service';
import { Bike } from '@/types/Bike';

export default async function HomePage() {
    // Sin esto, Next podría generar la página una sola vez al hacer "build" y dejarla congelada.
    await connection();

    // Variables para guardar el resultado o el error.
    let movies: Movie[] = [];
    let errorMessage: string | null = null; // string | null = puede ser texto o nada

    // try/catch: si el backend está apagado o falla, no se cae la página; mostramos un mensaje.
    try {
        movies = await moviesService.getAll();
    } catch {
        errorMessage = 'Could not load the movies. Is the backend running?';
    }

    return (
        <section className="space-y-6">
            {/* space-y-6: separa verticalmente los hijos 1.5rem */}
            <h1 className="text-3xl font-bold">Movies</h1>

            {/* RENDERIZADO CONDICIONAL con &&: solo se pinta si errorMessage tiene valor */}
            {errorMessage && (
                <div role="alert" className="alert alert-error">
                    {errorMessage}
                </div>
            )}

            {!errorMessage && movies.length === 0 && <p>There are no movies available.</p>}

            {/*
              GRILLA RESPONSIVA (mobile-first):
              grid-cols-1 → 1 columna en celular
              sm:grid-cols-2 → 2 columnas desde 640px
              lg:grid-cols-3 → 3 columnas desde 1024px
            */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/*
                  .map() RECORRE LA LISTA y por cada película devuelve un <MovieCard>.
                  No sabemos cuántas películas hay (3, 20...), map pinta las que existan.
                  key={movie.id}: React exige una clave ÚNICA en listas para identificar cada elemento.
                */}
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </section>
    );
}
