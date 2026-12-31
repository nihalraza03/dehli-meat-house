import { LoaderCircle } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-24 text-xl text-soft">
      <LoaderCircle size={44} className="animate-spin text-plum" aria-hidden="true" />
      Loading the menu...
    </div>
  );
}
