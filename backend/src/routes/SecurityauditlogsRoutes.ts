import { Router } from 'express';
import SecurityauditlogsController from '../controllers/SecurityauditlogsController';

const router = Router();

router.get('/', SecurityauditlogsController.getAll);
router.get('/:id', SecurityauditlogsController.getById);
router.post('/', SecurityauditlogsController.create);
router.put('/:id', SecurityauditlogsController.update);
router.delete('/:id', SecurityauditlogsController.delete);

export default router;
