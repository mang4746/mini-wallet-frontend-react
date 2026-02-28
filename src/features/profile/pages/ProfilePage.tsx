import { useAuth } from "@/features/auth/hooks/useAuth";
import { ProfileCard } from "../components";

export default function ProfilePage() {

  const { user } = useAuth();

  return (
    <div className="container mx-auto p-4">
      {/* Titulo */}
      <h1 className="text-2xl font-semibold">Mi Perfil</h1>
      <p className="text-gray-500  font-semibold">Información personal y datos de la cuenta</p>
      <div className="divider text-gray-400"></div>
      
      {/* Contenido */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-7">
          { user && (
          <ProfileCard {...user} />
        )}
        </div>
        <div className="col-span-12 md:col-span-5">
          <span className="badge rounded-full">...</span>
        </div>
      </div>
      
      

    </div>
  );
}