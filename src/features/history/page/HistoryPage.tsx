import { HistoryList } from "../components";

export default function HistoryPage() {
  return (
    <div className="container mx-auto p-4">

      {/* Titulo */}
      <h1 className="text-2xl font-semibold">Historial de Intercambios</h1>
      <p className="text-gray-500  font-semibold">Revisa tus intercambios realizados</p>
      <div className="divider text-gray-400"></div>

      {/* Contenido */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-12">
          <HistoryList />
        </div>
      </div>

    </div>
  )
}
