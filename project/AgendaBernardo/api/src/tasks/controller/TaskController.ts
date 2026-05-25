import { Request, Response } from "express";
import { TaskService } from "../services/TaskService";

class TaskController {
    async createTask(req:Request, res:Response) {
        try {
            const { name, description, priority, limitDate} =  req.body;
            
            const service= new TaskService();
            const task= await service.createTask({name, description, priority, limitDate});

            return res.status(201).json(task);
        } catch(error:any) {
            return res.status(400).json({erro:error.message});
        }
    }
    async getAll(req:Request, res:Response){
        const service= new TaskService();
        const tasks= await service.getAll();
        return res.status(200).json(tasks);
    }
    async getDay(req:Request, res:Response){
        try {
            const service = new TaskService();
            const tasks = await service.getDay();
            return res.status(200).json(tasks);
        } catch(error:any) {
            return res.status(400).json({erro:error.message});
        }
    }
    async getWeek(req:Request, res:Response) {
        try {
            const service= new TaskService();
            const tasks = await service.getWeek();
            return res.status(200).json(tasks);
        } catch(error:any) {
            return res.status(400).json({erro:error.message});
        }

    }
    async getOtherTasks(req:Request, res:Response) {
        try {
            const service= new TaskService();
            const tasks = await service.getOtherTasks();
            return res.status(200).json(tasks);
        } catch(error:any) {
            return res.status(400).json({erro:error.message});
        }
    }
    async deleteTask(req:Request, res:Response) {
        try {
            const id = Number(req.params.id);

            const service= new TaskService();
            await service.deleteTask(id);

            return res.status(204).send();
        } catch(error:any) {
            return res.status(404).json({error:error.message});
        }
    }
    async attTask(req:Request, res:Response) {
        try {
            const id = Number(req.params.id);
            const {name, description, priority, limitDate} = req.body;

            const service = new TaskService();
            const task= await service.attTask(id, name, description, priority, limitDate);

            return res.status(200).json(task);
        } catch(error:any) {
            return res.status(404).json({error: error.message});
        }
    }
}

export {TaskController};