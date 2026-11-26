import Link from 'next/link';
import { Bike as BikeType } from '@/types/Bike';


export default function bikecard({ Bike }: { Bike: BikeType }) {
    return (
        <div className="card bg-base-100 shadow-md transition hover:shadow-xl">
            <div className="card-body">
                {/* Las llaves { } en JSX permiten meter JavaScript dentro del HTML */}
                <h2 className="card-title">{Bike.id}</h2>

                {/* badge = etiqueta pequeña de DaisyUI. flex-wrap: si no caben, bajan de línea */}
                <div className="flex flex-wrap gap-2">
                    <span className="badge badge-primary">{Bike.type}</span>
                    <span className="badge badge-ghost">{Bike.battery} min</span>
                </div>

                <div className="card-actions justify-end">

                    <Link href={`/movies/${Bike.id}`} className="btn btn-primary btn-sm">
                        View screenings
                    </Link>
                </div>
            </div>
        </div>
    );
}
