import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { Task } from '../types/task';
import { getDayTasks, deleteTask } from '../services/task';

const TarefaDoDia = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getDayTasks().then((data) => setTasks([...data].sort((a, b) => a.priority - b.priority)));
  }, []);

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="w-full max-w-xl min-h-80 bg-amber-50 border border-amber-100 rounded-xl shadow-md p-6">
      <h1 className="text-gray-950 text-center text-[25px] mb-4">Tarefas do dia</h1>
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg p-4 shadow-sm border border-amber-100 flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block bg-amber-200 text-amber-800 text-xs font-bold px-2 py-0.5 rounded mb-1">ID {task.id}</span>
                <p className="font-semibold text-gray-800">{task.name}</p>
                {task.description && <p className="text-sm text-gray-500">{task.description}</p>}
                <p className="text-xs text-gray-400 mt-1">Prioridade: {task.priority}</p>
              </div>
              <button
                onClick={() => handleDelete(task.id)}
                className="text-red-400 hover:text-red-600 text-sm ml-4 shrink-0"
              >✕</button>
            </div>
            <div className="flex justify-end mt-3">
              <button
                onClick={() => navigate(`/AttTask?id=${task.id}`)}
                className="text-xs px-3 py-1 rounded-lg border border-amber-300 text-amber-700 hover:bg-amber-100"
              >Alterar</button>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <p className="text-center text-gray-400 text-sm">Nenhuma tarefa para hoje</p>
        )}
      </div>
    </div>
  );
};

export default TarefaDoDia;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    