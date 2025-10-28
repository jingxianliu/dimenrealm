import * as React from "react"
import { cn } from "../../lib/utils"
import { X } from "lucide-react"

interface ToastProps {
  id: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive' | 'success';
  onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ id, title, description, variant = 'default', onClose }) => {
  const variants = {
    default: "bg-background border",
    destructive: "bg-destructive text-destructive-foreground",
    success: "bg-green-600 text-white"
  };

  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md p-6 pr-8 shadow-lg transition-all",
        variants[variant]
      )}
    >
      <div className="grid gap-1">
        {title && <div className="text-sm font-semibold">{title}</div>}
        {description && <div className="text-sm opacity-90">{description}</div>}
      </div>
      <button
        className="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100"
        onClick={() => onClose(id)}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export { Toast }