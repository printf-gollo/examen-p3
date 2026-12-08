import { api } from '../../../conf/Api';
import type { Oferta } from '../types';

export async function obtenerOfertas() {
  const { data } = await api.get<Oferta[]>('/offers');
  return data;
}
