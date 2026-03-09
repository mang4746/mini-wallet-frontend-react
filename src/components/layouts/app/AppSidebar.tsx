import { NavLink } from "react-router-dom";
import { SiWalletconnect } from "react-icons/si";
import { menuItems } from "@/config/navigation";

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AppSidebar({ isOpen, onClose }: AppSidebarProps) {
  return (
    <>
      <aside
        className={`
          bg-base-100 rounded-r-2xl shadow-2xl overflow-y-auto
          transition-all duration-300
          
          fixed md:relative
          top-0 left-0 h-screen
          z-40
          
          ${isOpen ? "w-70" : "w-0"}
          ${!isOpen && "md:overflow-hidden"}
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="p-6 text-center border-b border-base-200">
          <div className="text-primary font-bold text-lg flex items-center gap-2 mt-2">
            <img
              src="/mini-wallet-icon.ico"
              alt="Mini Wallet"
              className="w-7 h-7"
            />
            Mini Wallet
          </div>
        </div>

        <nav>
          <ul className="menu rounded-box w-full">
            <li>
              <h2 className="menu-title text-xs font-semibold">MENU</h2>
              <ul className="space-y-2">
                {menuItems.map(({ label, path, icon: Icon, end }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={end}
                    className={({ isActive }) =>
                      `p-3 flex items-center gap-2 rounded ${
                        isActive
                          ? "font-bold text-primary border-l-4 border-primary bg-primary/5"
                          : "font-semibold text-secondary hover:bg-base-200/40"
                      }`
                    }
                  >
                    <Icon size={24} />
                    {label}
                  </NavLink>
                ))}
              </ul>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-30"
          onClick={onClose}
        />
      )}
    </>
  );
}