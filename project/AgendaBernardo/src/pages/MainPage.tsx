import Header from "../components/header";
import TarefaDaSemana from "../components/TarefaDaSemana";
import TarefaDoDia from "../components/TarefaDoDia";
import TarefasLongoPrazo from "../components/TarefasLongoPrazo";


const MainPage = () => {
  return (
    <div className="Página inicial">
      <Header />
        <main className="ml-64 min-h-screen p-4">
          <section className="flex flex-wrap gap-6">
            <TarefaDoDia />
            <TarefaDaSemana />
            <TarefasLongoPrazo />
          </section>
        </main>
    </div>
  )
}

export default MainPage