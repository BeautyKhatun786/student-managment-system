import React from "react";
import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ size = 28, label }) => (
  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
    <Loader2 size={size} className="animate-spin text-brand-500" />
    {label && <span className="text-sm">{label}</span>}
  </div>
);

export default LoadingSpinner;
