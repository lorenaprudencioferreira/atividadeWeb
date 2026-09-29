import { Router } from 'express';
import * as bookController from '../controllers/book.controller';

const router = Router();

router.get('/books', bookController.index);
router.get('/books/:id', bookController.show);
router.post('/books', bookController.store);
router.put('/books/:id', bookController.update);
router.delete('/books/:id', bookController.destroy);
router.patch('/books/:id', bookController.patch);

export default router;