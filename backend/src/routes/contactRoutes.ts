import { Router } from 'express';
import { getContacts, createContact, updateContact, deleteContact } from '../controllers/contactController';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();
router.use(authenticate);
router.get('/', getContacts);
router.post('/', createContact);
router.put('/:id', updateContact);
router.delete('/:id', deleteContact);

export default router;