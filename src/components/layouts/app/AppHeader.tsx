import { MdArrowBackIos, MdLogout } from "react-icons/md";
import { IoMenu } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { useAuth } from "@/features/auth/hooks/useAuth";

interface AppHeaderProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export function AppHeader({
  isSidebarOpen,
  toggleSidebar,
}: AppHeaderProps) {
  const { logout } = useAuth();

  return (
    <header className="h-12 flex items-center justify-between px-4 py-8 bg-base-200/50 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          className="btn btn-link text-secondary"
          onClick={toggleSidebar}
        >
          {isSidebarOpen ? (
            <MdArrowBackIos size={24} />
          ) : (
            <IoMenu size={24} />
          )}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <label className="swap swap-rotate">
          <input
            type="checkbox"
            className="theme-controller"
            value="night"
          />

          {/* Sun */}
          <svg
            className="swap-off h-6 w-6 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41..." />
          </svg>

          {/* Moon */}
          <svg
            className="swap-on h-6 w-6 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M21.64,13a1,1,0,0,0-1.05-.14..." />
          </svg>
        </label>

        <button className="btn btn-link no-underline text-base-content">
          <FiUser size={18} />
          Perfil
        </button>

        <button
          className="btn btn-link no-underline text-base-content"
          onClick={logout}
        >
          <MdLogout size={18} />
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
}