import { LogOut, Menu, ShoppingCart, X, Zap } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    isActive ? "text-[#c8f400]" : "text-white hover:text-[#c8f400]";

  return (
    <header className="relative z-20 flex w-full flex-wrap items-center justify-between gap-y-3 px-2 py-2 text-white sm:px-4">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c8f400]">
          <Zap className="text-black" />
        </span>
        <span className="text-xl">
          Sky<span className="text-[#c8f400]">Mart</span>
        </span>
      </div>

      <nav className="hidden items-center gap-6 text-[15px] md:flex">
        <NavLink className={linkClass} to="/home">
          Home
        </NavLink>
        <NavLink className={linkClass} to="/products">
          Shop
        </NavLink>
        <NavLink className={linkClass} to="/about">
          About
        </NavLink>
      </nav>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden items-center justify-center gap-2 rounded-xl border border-[#3f3d3d] bg-[#191919] px-3 py-2 sm:flex">
          <span className="h-5 w-5 rounded border" />
          <span>shaiksha</span>
        </div>
        <NavLink
          to="/cart"
          aria-label="Shopping cart"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3f3d3d] p-2"
        >
          <ShoppingCart />
        </NavLink>
        <NavLink
          to="/register"
          aria-label="Sign out"
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-[#3f3d3d] p-2 sm:flex"
        >
          <LogOut />
        </NavLink>
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3f3d3d] md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="flex w-full flex-col gap-4 border-t border-[#292929] px-2 pb-2 pt-4 text-sm md:hidden">
          <NavLink
            className={linkClass}
            to="/home"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            className={linkClass}
            to="/products"
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </NavLink>
          <NavLink
            className={linkClass}
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            className={`flex items-center gap-2 ${linkClass({ isActive: false })}`}
            to="/register"
            onClick={() => setMenuOpen(false)}
          >
            <LogOut size={16} />
            Sign out
          </NavLink>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
