import { Router } from 'express';
import { OfferController } from '../controllers/offers.controller.ts';

const router = Router();
const controlador = new OfferController();

router.post('/', controlador.crearOferta);
router.get('/', controlador.obtenerDisponibles);

export default router;
