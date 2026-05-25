import { api } from "./api";
import type { Task, CreateTaskData } from "../types/task";

export async function getAllTasks(): Promise<Task[]> {
    const response = await api.get<Task[]>("/tasks");
    return response.data;
}

export async function getDayTasks(): Promise<Task[]> {
    const response = await api.get<Task[]>("/tasks/day");
    return response.data;
}

export async function getWeekTasks(): Promise<Task[]> {
    const response = await api.get<Task[]>("/tasks/week");
    return response.data;
}

export async function getOtherTasks(): Promise<Task[]> {
    const response = await api.get<Task[]>("/tasks/other");
    return response.data;
}

export async function createTask(data: CreateTaskData): Promise<Task> {
    const response = await api.post<Task>("/tasks", data);
    return response.data;
}

export async function deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
}

export async function attTask(id: number, data: Partial<CreateTaskData>): Promise<Task> {
    const response = await api.patch<Task>(`/tasks/${id}`, data);
    return response.data;
}
