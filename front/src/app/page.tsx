
import { connection } from 'next/server';
import { bikeService } from './service/Bike.service';
import { Bike } from '@/types/Bike';

export default async function HomePage() {
    const data = await fetch("http://localhost:3001/stations")
  

    // Variables para guardar el resultado o el error.
    let bike: Bike[] = [];
    let errorMessage: string | null = null; // string | null = puede ser texto o nada

    // try/catch: si el backend está apagado o falla, no se cae la página; mostramos un mensaje.
    try {
        bike = await bikeService.getAll();
    } catch {
        errorMessage = 'No encontre bicis el back esta bien?';
    }

    return (
        <section className="space-y-6">
            {/* space-y-6: separa verticalmente los hijos 1.5rem */}
            <h1 className="text-3xl font-bold">Bikes</h1>

            {/* RENDERIZADO CONDICIONAL con &&: solo se pinta si errorMessage tiene valor */}
            {errorMessage && (
                <div role="alert" className="alert alert-error">
                    {errorMessage}
                </div>
            )}

            {!errorMessage && bike.length === 0 && <p>No hay bicis.</p>}

            {/*
              GRILLA RESPONSIVA (mobile-first):
              grid-cols-1 → 1 columna en celular
              sm:grid-cols-2 → 2 columnas desde 640px
              lg:grid-cols-3 → 3 columnas desde 1024px
            */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {bike.map((bike) => (
                    <bikecard key={bike.id} BikeType={bike} />
                ))}
            </div>
        </section>
    );

  }