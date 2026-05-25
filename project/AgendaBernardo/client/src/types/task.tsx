export interface Task {
    id: number;
    name: string;
    description: string;
    created_at: string;
    limitDate: string;
    priority: number;

}

export type CreateTaskData=  Omit<Task, 'id' | 'created_at'>;