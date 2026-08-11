import React from "react";
import { CheckCircle2, PauseCircle } from "lucide-react";

const StatusBadge = ({ status }) => {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
      }`}
    >
      {isActive ? <CheckCircle2 size={13} /> : <PauseCircle size={13} />}
      {status}
    </span>
  );
};

export default StatusBadge;
