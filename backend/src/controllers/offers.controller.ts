import type { Request, Response } from 'express';
import { UniqueConstraintError } from 'sequelize';
import { Offer } from '../models/index.ts';
import { generateSixDigitCode } from '../utils/generateCode.util.ts';

export class OfferController {
  async crearOferta(req: Request, res: Response) {
    const { name, discountPercentage } = req.body ?? {};
    const nombre = typeof name === 'string' ? name.trim() : '';

    if (!nombre || [...nombre].length > 255) {
      return res
        .status(400)
        .json({ message: 'El nombre debe tener entre 1 y 255 caracteres.' });
    }
    if (
      !Number.isInteger(discountPercentage) ||
      discountPercentage < 1 ||
      discountPercentage > 100
    ) {
      return res
        .status(400)
        .json({ message: 'El descuento debe ser un entero entre 1 y 100.' });
    }

    for (let intento = 0; intento < 5; intento++) {
      try {
        const oferta = await Offer.create({
          name: nombre,
          code: generateSixDigitCode(),
          discountPercentage,
          isUsed: false,
        });
        return res.status(201).json(oferta);
      } catch (error) {
        if (!(error instanceof UniqueConstraintError)) {
          return res
            .status(500)
            .json({ message: 'No se pudo guardar el cupon.' });
        }
      }
    }
    return res
      .status(503)
      .json({ message: 'No se pudo generar un codigo disponible.' });
  }

  async obtenerDisponibles(_req: Request, res: Response) {
    try {
      const ofertas = await Offer.findAll({
        where: { isUsed: false },
        order: [['id', 'ASC']],
      });
      return res.json(ofertas);
    } catch {
      return res
        .status(500)
        .json({ message: 'No se pudieron consultar los cupones.' });
    }
  }
}
