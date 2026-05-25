import { Router } from "express";
import { TaskController } from "../controller/TaskController";

const TaskRoutes = Router();
const controller = new TaskController();

TaskRoutes.post("/", controller.createTask);

TaskRoutes.get("/", controller.getAll);

TaskRoutes.get("/day", controller.getDay);

TaskRoutes.get("/week", controller.getWeek);

TaskRoutes.get("/other", controller.getOtherTasks);

TaskRoutes.delete("/:id", controller.deleteTask);
TaskRoutes.patch("/:id", controller.attTask);

export { TaskRoutes };
