import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { listSweets, createSweet, updateSweet, deleteSweet, purchaseSweet, restockSweet } from '../controllers/sweets.js';

const router = Router();

router.get('/sweets', requireAuth, listSweets);
router.get('/sweets/search', requireAuth, listSweets);

router.post('/sweets', requireAuth, requireAdmin, createSweet);
router.put('/sweets/:id', requireAuth, requireAdmin, updateSweet);
router.delete('/sweets/:id', requireAuth, requireAdmin, deleteSweet);

router.post('/sweets/:id/purchase', requireAuth, purchaseSweet);
router.post('/sweets/:id/restock', requireAuth, requireAdmin, restockSweet);

export default router;