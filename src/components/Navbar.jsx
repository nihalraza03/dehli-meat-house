import { useContext } from "react";
import { ShoppingBag } from "lucide-react";
import { CartContext } from "../context/CartContext";

export function Navbar({ name, urduName }) {
  const { cart } = useContext(CartContext);

  return (
    <nav className="sticky top-0 z-20 bg-plum text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="text-xl font-extrabold whitespace-nowrap sm:text-2xl">{name}</span>
          <span lang="ur" dir="rtl" className="hidden font-urdu text-lg leading-loose text-haldi sm:block">
            {urduName}
          </span>
        </a>
        <div className="flex items-center gap-6 text-lg font-medium">
          <a href="#menu" className="hidden hover:text-haldi sm:block">
            Menu
          </a>
          <a href="#order" className="flex items-center gap-2 whitespace-nowrap hover:text-haldi">
            <ShoppingBag size={20} aria-hidden="true" />
            My order
            <span
              aria-label={`${cart.length} dishes in your order`}
              className="flex h-7 min-w-7 items-center justify-center rounded-full bg-haldi px-2 text-base font-extrabold text-plum-dark"
            >
              {cart.length}
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}
