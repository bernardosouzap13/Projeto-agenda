
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { CreateTaskData } from '../types/task';
import { attTask } from '../services/task';

const AttTask = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [id, setId] = useState(searchParams.get('id') ?? '');
  const [formData, setFormData] = useState<Partial<CreateTaskData>>({
    name: '',
    description: '',
    limitDate: '',
    priority: undefined,
  });

  const handleChange = (field: keyof CreateTaskData, value: string) => {
    setFormData((curr) => ({
      ...curr,
      [field]: field === 'priority' ? (value === '' ? undefined : Number(value)) : value || undefined,
    }));
  };

  const handleSave = async () => {
    if (!id) return;
    const payload = Object.fromEntries(
      Object.entries(formData).filter(([, v]) => v !== undefined && v !== '')
    ) as Partial<CreateTaskData>;
    if (Object.keys(payload).length === 0) return;
    await attTask(Number(id), payload);
    navigate('/');
  };

  return (
    <div>
      <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-8">
        <input
          placeholder="ID da tarefa"
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input
          placeholder="Nome (opcional)"
          value={formData.name ?? ''}
          onChange={(e) => handleChange('name', e.target.value)}
        />
        <input
          placeholder="Descrição (opcional)"
          value={formData.description ?? ''}
          onChange={(e) => handleChange('description', e.target.value)}
        />
        <input
          placeholder="Prioridade (opcional)"
          type="number"
          value={formData.priority ?? ''}
          onChange={(e) => handleChange('priority', e.target.value)}
        />
        <input
          type="date"
          value={formData.limitDate ?? ''}
          onChange={(e) => handleChange('limitDate', e.target.value)}
        />
        <button onClick={handleSave}>Alterar</button>
      </div>
    </div>
  );
};

export default AttTask;