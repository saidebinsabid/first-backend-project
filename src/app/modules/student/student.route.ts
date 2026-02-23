import express from 'express';
import { StudentControllers } from './student.controller.js';
const router = express.Router();

// will call contoller function
router.post('/create-student', StudentControllers.createStudent);
router.get('/', StudentControllers.getAllStudents);
router.get('/:studentId', StudentControllers.getSingleStudents);
export const StudentRoutes = router;
