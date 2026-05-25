import 'dotenv/config'
import express from "express";
import cors from "cors";
import { TaskRoutes } from '../tasks/routes/TaskRoutes';

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());

app.use('/tasks', TaskRoutes);

export{app};