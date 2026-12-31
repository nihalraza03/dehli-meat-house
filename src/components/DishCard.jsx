import { useContext } from "react";
import { Check } from "lucide-react";
import { CartContext } from "../context/CartContext";

export function DishCard({ dish }) {
  const { cart, addToCart } = useContext(CartContext);

  const isAdded = cart.some((item) => item.id === dish.id);
  const isSoldOut = !dish.is_available;

  let buttonText = "Add to order";
  let buttonStyle = "cursor-pointer bg-plum text-white hover:bg-plum-dark";

  if (isSoldOut) {
    buttonText = "Sold out";
    buttonStyle = "bg-plum/10 text-soft";
  } else if (isAdded) {
    buttonText = "Added";
    buttonStyle = "bg-dhania/15 text-dhania";
  }

  return (
    <article className="relative flex min-h-60 overflow-hidden rounded-2xl bg-white">
      <div className="relative z-10 flex w-[58%] flex-col items-start p-5">
        <h3 className="text-2xl leading-tight font-extrabold text-plum">{dish.name}</h3>
        <p lang="ur" dir="rtl" className="font-urdu text-base leading-[2.2] text-mirch">
          {dish.urdu_name}
        </p>
        <p className="mt-1 leading-snug text-soft">{dish.description}</p>
        <p className="mt-auto pt-3 text-xl font-extrabold">Rs. {dish.price.toLocaleString()}</p>
        <button
          type="button"
          disabled={isAdded || isSoldOut}
          onClick={() => addToCart(dish)}
          aria-label={`${buttonText}: ${dish.name}`}
          className={`mt-2 flex items-center gap-2 rounded-lg px-4 py-2 text-lg font-bold ${buttonStyle}`}
        >
          {isAdded && !isSoldOut && <Check size={18} aria-hidden="true" />}
          {buttonText}
        </button>
      </div>
      <img
        src={dish.image}
        alt=""
        className={`absolute top-1/2 -right-32 h-64 w-64 sm:-right-20 -translate-y-1/2 ${
          isSoldOut ? "opacity-50 grayscale" : ""
        }`}
      />
    </article>
  );
}
