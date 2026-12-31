import { useEffect, useState } from "react";
import { API_URL } from "../api";
import { CategoryFilter } from "./CategoryFilter";
import { DishCard } from "./DishCard";
import { ErrorBox } from "./ErrorBox";
import { LoadingSpinner } from "./LoadingSpinner";

export function MenuList() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let isMounted = true;

    async function fetchMenu() {
      try {
        const response = await fetch(`${API_URL}/api/menu`);
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        if (isMounted) setDishes(data);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchMenu();
    return () => {
      isMounted = false;
    };
  }, []);

  // every category once, in menu order
  const categories = dishes
    .map((dish) => dish.category)
    .filter((name, index, all) => all.indexOf(name) === index);

  const visibleDishes = dishes.filter(
    (dish) => category === "All" || dish.category === category
  );

  return (
    <section id="menu">
      <h2 className="text-4xl font-extrabold text-plum">Menu</h2>

      {loading && <LoadingSpinner />}

      {error && <ErrorBox message={error} />}

      {!loading && !error && (
        <>
          <CategoryFilter
            categories={["All", ...categories]}
            selected={category}
            onSelect={setCategory}
          />
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {visibleDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
