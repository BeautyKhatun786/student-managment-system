import React from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, User } from "lucide-react";
import StatusBadge from "./StatusBadge.jsx";
import { formatDate } from "../utils/formatDate.js";
import { getImageUrl } from "../utils/getImageUrl.js";

const StudentTable = ({ students, onDelete }) => {
  return (
    <div className="table-scroll rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
            <th className="px-4 py-3 font-medium">Photo</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Email</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Course</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
              <td className="px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
                  {student.profileImage ? (
                    <img src={getImageUrl(student.profileImage)} alt={student.fullName} className="h-full w-full object-cover" />
                  ) : (
                    <User size={16} className="text-slate-400" />
                  )}
                </div>
              </td>
              <td className="px-4 py-3 font-medium text-slate-700">{student.fullName}</td>
              <td className="px-4 py-3 text-slate-500">{student.email}</td>
              <td className="px-4 py-3 text-slate-500">{student.phone}</td>
              <td className="px-4 py-3 text-slate-500">{student.course}</td>
              <td className="px-4 py-3">
                <StatusBadge status={student.status} />
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Link
                    to={`/students/edit/${student._id}`}
                    title="Edit student"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-600"
                  >
                    <Pencil size={15} />
                  </Link>
                  <button
                    title="Delete student"
                    onClick={() => onDelete(student)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
