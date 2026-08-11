import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({ title = "Nothing here yet", description, actionLabel, onAction, icon: Icon = Inbox }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
      <Icon size={26} className="text-slate-400" />
    </div>
    <div>
      <p className="font-medium text-slate-700">{title}</p>
      {description && <p className="mt-1 text-sm text-slate-400">{description}</p>}
    </div>
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="mt-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export default EmptyState;
