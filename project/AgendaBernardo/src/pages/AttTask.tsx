
const AttTask = () => {
  return (
    <div>
        <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-8">
            <input
              placeholder="ID da tarefa"
            />
            <input
              placeholder="Descrição"
            />
            <input
              placeholder="Prioridade"
            />
            <input
              type="date"
            />
            <button>Alterar</button>
        </div>
    </div>
  )
}

export default AttTask