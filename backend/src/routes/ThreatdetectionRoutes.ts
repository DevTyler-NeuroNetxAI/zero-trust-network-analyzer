import { Router } from 'express';
import ThreatdetectionController from '../controllers/ThreatdetectionController';

const router = Router();

router.get('/', ThreatdetectionController.getAll);
router.get('/:id', ThreatdetectionController.getById);
router.post('/', ThreatdetectionController.create);
router.put('/:id', ThreatdetectionController.update);
router.delete('/:id', ThreatdetectionController.delete);

export default router;
