import { useContext, useState } from "react";
import { API_URL } from "../api";
import { CartContext } from "../context/CartContext";
import { OrderItem } from "./OrderItem";

export function OrderPanel() {
  const { cart, total, removeFromCart, clearCart } = useContext(CartContext);
  const [customerName, setCustomerName] = useState("");
  const [orderNumber, setOrderNumber] = useState(null);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: customerName,
          items: cart,
          total: total,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }

      setOrderNumber(data.orderId);
      setCustomerName("");
      clearCart();
    } catch (err) {
      // fetch throws a TypeError when it cannot reach the server
      setError(err instanceof TypeError ? "we can't reach the kitchen. Try again." : err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <aside id="order" className="rounded-2xl bg-white p-6 lg:sticky lg:top-20">
      <h2 className="text-3xl font-extrabold text-plum">My order</h2>

      {cart.length === 0 && orderNumber && (
        <div role="status" className="mt-4 rounded-xl bg-dhania p-5 text-white">
          <p className="text-2xl font-extrabold">Order #{orderNumber} placed!</p>
          <p className="mt-1 text-lg">The kitchen has it. Add a dish to start another order.</p>
        </div>
      )}

      {cart.length === 0 && !orderNumber && (
        <p className="mt-3 text-lg text-soft">
          Nothing here yet. Press "Add to order" on a dish to begin.
        </p>
      )}

      {cart.length > 0 && (
        <>
          <ul className="mt-2 max-h-[38vh] overflow-y-auto">
            {cart.map((item) => (
              <OrderItem key={item.id} item={item} onRemove={removeFromCart} />
            ))}
          </ul>

          <div className="flex items-baseline justify-between py-4">
            <span className="text-lg text-soft">
              Total ({cart.length} {cart.length === 1 ? "dish" : "dishes"})
            </span>
            <span className="text-3xl font-extrabold">Rs. {total.toLocaleString()}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="customerName" className="text-lg font-bold">
              Your name
            </label>
            <input
              id="customerName"
              required
              maxLength={100}
              pattern=".*\S.*"
              title="Enter your name"
              autoComplete="name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="mt-1 w-full rounded-lg border-2 border-plum/30 px-3 py-2.5 text-lg"
            />
            {error && (
              <p role="alert" className="mt-3 font-medium text-mirch">
                Order not placed: {error}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="mt-4 w-full cursor-pointer rounded-lg bg-haldi py-3 text-xl font-extrabold text-plum-dark hover:brightness-95 disabled:opacity-60"
            >
              {sending ? "Placing order..." : "Place order"}
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
