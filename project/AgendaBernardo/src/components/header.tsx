import { Link } from "react-router"

const Header = () => {
  return (
    <div>
        <div className="fixed left-0 top-0 h-screen w-64 border= 1px bg-gray-800 text-white p-6 shadow-xl">
        <h1 className="text-[30px] font-medium text-center text-amber-200 p-2">Funções</h1>
        <div className="flex flex-col">
          <Link to="/NewTask" className="p-4">Criar tarefa</Link>
          <Link to="/AttTask" className="p-4">Atualizar tarefa</Link>
        </div>
        </div>
    </div>
  )
}

export default Header