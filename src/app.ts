import express from 'express';
import type { Application, Request, Response } from 'express';
import cors from 'cors';
import { StudentRoutes } from './app/modules/student/student.route.js';
const app: Application = express();

app.use(express.json());
app.use(cors());

// api/v1/students/create-student

// Application
app.use('/api/v1/students', StudentRoutes);

const getController = (req: Request, res: Response) => {
  const a = 10;
  res.send(a);
};

app.get('/', getController);

export default app;
