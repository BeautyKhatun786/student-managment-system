import React from "react";
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
      <Compass size={26} className="text-slate-400" />
    </div>
    <h1 className="text-2xl font-semibold text-slate-800">Page not found</h1>
    <p className="text-sm text-slate-400">The page you're looking for doesn't exist.</p>
    <Link
      to="/dashboard"
      className="mt-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
    >
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;
