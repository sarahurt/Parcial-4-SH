// Importamos la instancia de Axios centralizada y el tipo Bike.
import { api } from '@/shared/lib/api'; 
import { Bike } from '@/types/Bike';

export const bikeService = {
    
    async getAll(): Promise<Bike[]> {
        const { data } = await api.get<Bike[]>('/bikes');
        return data;
    },

    async getById(bikeId: string): Promise<Bike> {
        const { data } = await api.get<Bike>(`/Bikes/${bikeId}`);
        return data;
    },
};
