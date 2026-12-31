export function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="my-6 flex flex-wrap gap-x-6 gap-y-2 border-b-2 border-plum/15">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
          className={`-mb-0.5 cursor-pointer border-b-4 py-2 text-xl ${
            category === selected
              ? "border-haldi font-extrabold text-plum"
              : "border-transparent font-medium text-soft hover:text-plum"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
