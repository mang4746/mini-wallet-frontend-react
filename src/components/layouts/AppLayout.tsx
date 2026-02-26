import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useState } from 'react'
import { MdArrowBackIos, MdLogout, MdOutlineCurrencyExchange } from "react-icons/md";
import { IoMenu } from 'react-icons/io5';
import { SiWalletconnect } from "react-icons/si";
import { GoHome } from 'react-icons/go';
import { TbBrandCashapp } from 'react-icons/tb';
import { FiUser } from 'react-icons/fi';

export default function AppLayout() {
  const { logout } = useAuth()

  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen overflow-hidden bg-gray-200">

      {/* SIDEBAR */}
      <aside
        className={`
          bg-white rounded-r-2xl shadow-2xl overflow-y-auto
          transition-all duration-300
          
          fixed md:relative
          top-0 left-0 h-screen
          z-40
          
          ${isSidebarOpen ? "w-70" : "w-0"}
          
          ${!isSidebarOpen && "md:overflow-hidden"}
          
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="p-6 text-center border-b border-gray-200">
          <div className="text-sky-700 font-bold text-lg flex items-center gap-2 mt-2">
            <SiWalletconnect size={24} />
            Mini Wallet
          </div>
        </div>

        <nav>
          <ul className="menu rounded-box w-full">
            <li>
              <h2 className="menu-title">Menu</h2>
              <ul className='space-y-2'>
                <NavLink
                  to="/dashboard"
                  end
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-2 rounded ${isActive
                      ? "font-bold text-primary border-l-4 border-primary bg-blue-50"
                      : "font-semibold text-secondary hover:bg-gray-100"
                    }`
                  }
                >
                  <GoHome size={24} />
                  Inicio
                </NavLink>
                <NavLink
                  to="/exchange"
                  end
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-2 rounded ${isActive
                      ? "font-bold text-primary border-l-4 border-primary bg-blue-50"
                      : "font-semibold text-secondary hover:bg-gray-100"
                    }`
                  }
                >
                  <MdOutlineCurrencyExchange size={20} />
                  Intercambiar
                </NavLink>
                <NavLink
                  to="/other"
                  end
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-2 rounded ${isActive
                      ? "font-bold text-primary border-l-4 border-primary bg-blue-50"
                      : "font-semibold text-secondary hover:bg-gray-100"
                    }`
                  }
                >
                  <TbBrandCashapp size={24} />
                  Precios Cripto
                </NavLink>
              </ul>
            </li>
          </ul>
        </nav>
      </aside>

      {/* OVERLAY (solo mobile) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* CONTENEDOR DERECHO */}
      <div className="flex flex-col flex-1">

        {/* HEADER */}
        <header className="h-12 flex items-center justify-between px-4 py-8 bg-gray-200 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="btn btn-link text-secondary"
              onClick={() => setIsSidebarOpen(prev => !prev)}
            >
              {isSidebarOpen ? <MdArrowBackIos size={24} /> : <IoMenu size={24} />}

            </button>
            {/* <span className="font-semibold">
              Bienvenido
            </span> */}
          </div>

          <div className="flex items-center gap-4">
            <button className="btn">
              <FiUser size={18} />
              Perfil
            </button>
            <button className="btn" onClick={logout}>
              <MdLogout size={18} />
              Cerrar Sesión
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto p-6 bg-base-100 rounded-t-xl">
          <Outlet />
        </main>

      </div>
    </div>
  )
}