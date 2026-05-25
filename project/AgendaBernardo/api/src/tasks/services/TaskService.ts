import { prisma } from "../../config/prismaClient";

interface CreateTaskData {
    name: string;
    description?: string;
    limitDate: string;
    priority: number; 
}

class TaskService {
    async createTask(data:CreateTaskData) {
        if(!data.name || !data.limitDate || !data.priority) {
            throw new Error("Campos obrigatórios não foram preenchidos");
        }
        return prisma.task.create({ data });
    }
    async getAll() {
        return prisma.task.findMany();
    }
    async getDay() {
        const hoje= new Date().toISOString().split("T") [0];

        return prisma.task.findMany({
            where: {
                limitDate: hoje
            }
        })
    }
    async getWeek() {
        const hoje = new Date();

        const diaDaSemana = hoje.getDay();
        const diasAteSegunda = diaDaSemana === 0 ? -6 : 1 - diaDaSemana;

        const segunda = new Date(hoje);
        segunda.setDate(hoje.getDate() + diasAteSegunda);

        const domingo = new Date(segunda);
        domingo.setDate(segunda.getDate() + 6);

        const formatar = (d: Date) =>
            `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

        return prisma.task.findMany({
            where: {
                limitDate: {
                    gte: formatar(segunda),
                    lte: formatar(domingo)
                }
            }
        });
    }
    async getOtherTasks() {
        const hoje = new Date();

        const diaDaSemana = hoje.getDay();
        const diasAteSegunda = diaDaSemana === 0 ? -6 : 1 - diaDaSemana;

        const segunda = new Date(hoje);
        segunda.setDate(hoje.getDate() + diasAteSegunda);

        const domingo = new Date(segunda);
        domingo.setDate(segunda.getDate() + 6);

        const formatar = (d: Date) =>
            `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

        return prisma.task.findMany({
            where: {
                NOT: {
                    limitDate: {
                        gte: formatar(segunda),
                        lte: formatar(domingo)
                    }
                }   
            }
        });
    }
    async deleteTask(id:number) {
        const Task = await prisma.task.findUnique({where: {id}});

        if (!Task) {
            throw new Error("Tarefa não encontrada");
        }

        await prisma.task.delete({where: {id}});
    }
    async attTask(id:number, name?:string, description?:string, limitDate?:string, priority?:number) {
        const Task = await prisma.task.findUnique({where: {id}});

        if (!Task) {
            throw new Error("Tarefa não encontrada")
        }
        const data: any = {};
        if (name !== undefined) data.name = name;
        if (description !== undefined) data.description = description;
        if (limitDate !== undefined) data.limitDate = limitDate;
        if (priority !== undefined) data.priority = priority;

        return prisma.task.update({where: {id}, data});
    }

}

export {TaskService};