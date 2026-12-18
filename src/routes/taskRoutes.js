import { Router } from 'express';
import {
  createTask, getTasks, getTask, updateTask, deleteTask,
} from '../controllers/taskController.js';
import { validateId, validateTitle } from '../middleware/validate.js';

const router = Router();

router.route('/').get(getTasks).post(validateTitle(true), createTask);
router
  .route('/:id')
  .get(validateId, getTask)
  .put(validateId, validateTitle(false), updateTask)
  .patch(validateId, validateTitle(false), updateTask)
  .delete(validateId, deleteTask);

export default router;
