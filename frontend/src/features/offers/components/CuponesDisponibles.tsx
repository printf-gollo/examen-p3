import { useEffect, useState } from 'react';
import { obtenerOfertas } from '../services/offers.service';
import type { Oferta } from '../types';

export function CuponesDisponibles() {
  const [ofertas, setOfertas] = useState<Oferta[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargarOfertas() {
      try {
        const datos = await obtenerOfertas();
        if (activo) setOfertas(datos);
      } catch {
        if (activo) setError(true);
      }
    }

    void cargarOfertas();
    return () => {
      activo = false;
    };
  }, []);

  return (
    <section className='mt-10'>
      <h2 className='mb-4 text-2xl font-bold'>Cupones disponibles</h2>
      {error && <p role='alert'>No se pudieron cargar los cupones.</p>}
      {!error && ofertas === null && <p role='status'>Cargando cupones…</p>}
      {ofertas?.length === 0 && <p>No hay cupones disponibles</p>}
      {ofertas && ofertas.length > 0 && (
        <ul className='space-y-2'>
          {ofertas.map((oferta) => (
            <li key={oferta.id} className='rounded-lg border bg-white p-3'>
              <strong>{oferta.name}</strong> · Codigo {oferta.code} ·{' '}
              {oferta.discountPercentage}% de descuento
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
