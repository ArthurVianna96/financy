import Logo from "@/assets/Logo.svg";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import { Link, NavLink } from "react-router-dom";
import { Button } from "./ui/button";

type NavItem = { to: string; label: string; end?: boolean };

const NAV_ITEMS: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", end: true },
  { to: "/transactions", label: "Transações" },
  { to: "/categories", label: "Categorias" },
];

export default function Header() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto grid h-[69px] max-w-7xl grid-cols-3 items-center px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2 justify-self-start text-brand-base"
          aria-label="Financy — ir para o dashboard"
        >
          <img src={Logo} alt="Financy Logo" />
        </NavLink>

        <nav
          aria-label="Principal"
          className="hidden justify-self-center md:block"
        >
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      "text-sm transition-colors",
                      isActive
                        ? "font-semibold text-brand-base"
                        : "text-gray-500 hover:text-gray-700",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          asChild
          className="justify-self-end"
        >
          <Link to="/perfil">
            <Avatar>
              <AvatarFallback className="bg-gray-300 text-gray-700">
                {getInitials(user?.name)}
              </AvatarFallback>
            </Avatar>
          </Link>
        </Button>
      </div>
    </header>
  );
}
