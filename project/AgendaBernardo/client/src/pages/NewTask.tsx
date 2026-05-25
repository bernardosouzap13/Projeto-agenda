
import { useState } from 'react';
import { useNavigate } from 'react-router';
import type { CreateTaskData } from '../types/task';
import { createTask } from '../services/task';

const NewTask = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateTaskData>({
    name: '',
    description: '',
    limitDate: '',
    priority: 0,
  });

  const handleChange = (field: keyof CreateTaskData, value: string) => {
    setFormData((currentData) => ({
      ...currentData,
      [field]: field === 'priority' ? Number(value) : value,
    }));
  };

  const handleSave = async () => {
    if (!formData.name || !formData.limitDate || !formData.priority) return;
    await createTask(formData);
    navigate('/');
  };

  return (
    <div>
        <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-8">
            <input
              placeholder="Nome da tarefa"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            <input
              placeholder="Descrição"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
            <input
              placeholder="Prioridade"
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
            />
            <input
              type="date"
              value={formData.limitDate}
              onChange={(e) => handleChange('limitDate', e.target.value)}
            />
            <button onClick={handleSave}>Adicionar</button>
        </div>
    </div>
  )
}

export default NewTask