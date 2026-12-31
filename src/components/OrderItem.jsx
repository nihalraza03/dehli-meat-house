import { Trash2 } from "lucide-react";

export function OrderItem({ item, onRemove }) {
  return (
    <li className="flex items-center gap-3 border-b border-dashed border-plum/30 py-3">
      <img src={item.image} alt="" className="h-12 w-12" />
      <div className="flex-1">
        <p className="text-lg leading-tight font-bold">{item.name}</p>
        <p className="text-soft">Rs. {item.price.toLocaleString()}</p>
      </div>
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
        className="flex cursor-pointer items-center gap-1 rounded-lg p-2 font-medium text-mirch hover:bg-mirch/10"
      >
        <Trash2 size={18} aria-hidden="true" />
        Remove
      </button>
    </li>
  );
}
