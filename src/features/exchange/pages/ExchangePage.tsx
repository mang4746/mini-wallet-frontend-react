import { ExchangeForm } from "../components";

export default function ExchangePage() {
  return (
    <div className="container mx-auto px-4 py-8">

      {/* Titulo */}
      <h1 className="text-2xl font-semibold">Intercambio</h1>
      <p className="text-gray-500  font-semibold">Intercambia divisas por Cripto y viceversa</p>
      <div className="divider text-gray-400"></div>

      {/* Contenido */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-7">
          <ExchangeForm />
        </div>
        <div className="col-span-12 md:col-span-5">
          <span className="badge rounded-full">...</span>
        </div>
      </div>

    </div>
  )
}
