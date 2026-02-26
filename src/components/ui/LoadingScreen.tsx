export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <span className="loading loading-ring loading-xl text-white scale-150"></span>
        <p className="text-white font-medium">Cargando...</p>
      </div>
    </div>
  )
}