import { GoHome } from "react-icons/go";
import { MdOutlineCurrencyExchange, MdOutlineHistory } from "react-icons/md";

export interface MenuItem {
  label: string;
  path: string;
  icon: React.ElementType;
  end?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    label: "Inicio",
    path: "/dashboard",
    icon: GoHome,
    end: true,
  },
  {
    label: "Intercambio",
    path: "/exchange",
    icon: MdOutlineCurrencyExchange,
    end: true,
  },
  {
    label: "Historial",
    path: "/history",
    icon: MdOutlineHistory,
    end: true,
  },
];