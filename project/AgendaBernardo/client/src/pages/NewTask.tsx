
import { useState } from 'react';
import type { CreateTaskData } from '../types/task';

const NewTask = () => {
  const [formData, setFormData] = useState<CreateTaskData>({
    name: '',
    description: '',
    limitDate:'',
    priority: 0,

  });

  const handleChange = (field: keyof CreateTaskData, value: string) => {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.description || !formData.limitDate) return;
    console.log(formData); // aqui você vai chamar a função/API que salva a tarefa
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