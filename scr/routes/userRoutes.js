import express from 'express';
import { createFuncionario, getFunc, updateFunc, deleteFunc } from '../controllers/userController.js';

const router = express.Router(); 

router.post('/', createFuncionario);
router.get('/', getFunc);
router.put('/:id', updateFunc);
router.delete('/:id', deleteFunc);

export default router;