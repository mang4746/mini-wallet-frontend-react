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
    <div className="flex h-screen overflow-hidden bg-base-200">

      {/* SIDEBAR */}
      <aside
        className={`
          bg-base-100 rounded-r-2xl shadow-2xl overflow-y-auto
          transition-all duration-300
          
          fixed md:relative
          top-0 left-0 h-screen
          z-40
          
          ${isSidebarOpen ? "w-70" : "w-0"}
          
          ${!isSidebarOpen && "md:overflow-hidden"}
          
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="p-6 text-center border-b border-base-200">
          <div className="text-primary font-bold text-lg flex items-center gap-2 mt-2">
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
                      ? "font-bold text-primary border-l-4 border-primary bg-base-200"
                      : "font-semibold text-secondary hover:bg-base-200"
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
                      ? "font-bold text-primary border-l-4 border-primary bg-base-200"
                      : "font-semibold text-secondary hover:bg-base-200"
                    }`
                  }
                >
                  <MdOutlineCurrencyExchange size={20} />
                  Intercambio
                </NavLink>
                <NavLink
                  to="/other"
                  end
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-2 rounded ${isActive
                      ? "font-bold text-primary border-l-4 border-primary bg-base-200"
                      : "font-semibold text-secondary hover:bg-base-200"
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
        <header className="h-12 flex items-center justify-between px-4 py-8 bg-base-200 flex-shrink-0">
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

            <label className="swap swap-rotate">
              <input type="checkbox" className="theme-controller" value="night" />
              {/* sun icon */}
              <svg className="swap-off h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
              </svg>
              {/* moon icon */}
              <svg className="swap-on h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
              </svg>
            </label>
            <button className="btn btn-link no-underline text-base-content">
              <FiUser size={18} />
              Perfil
            </button>
            <button className="btn btn-link no-underline text-base-content" onClick={logout}>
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