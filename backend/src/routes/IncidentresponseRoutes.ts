import { Router } from 'express';
import IncidentresponseController from '../controllers/IncidentresponseController';

const router = Router();

router.get('/', IncidentresponseController.getAll);
router.get('/:id', IncidentresponseController.getById);
router.post('/', IncidentresponseController.create);
router.put('/:id', IncidentresponseController.update);
router.delete('/:id', IncidentresponseController.delete);

export default router;
