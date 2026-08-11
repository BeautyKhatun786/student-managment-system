import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, UserX, Clock3, User } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { getDashboardStats } from "../services/dashboardService.js";
import { formatDate } from "../utils/formatDate.js";
import { getImageUrl } from "../utils/getImageUrl.js";
import { toast } from "sonner";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStats();
        setStats(res.data);
      } catch (err) {
        toast.error("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout title="Dashboard">
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <LoadingSpinner label="Loading dashboard..." />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Students" value={stats.totalStudents} icon={Users} tone="brand" />
            <StatCard label="Active Students" value={stats.activeStudents} icon={UserCheck} tone="green" />
            <StatCard label="Inactive Students" value={stats.inactiveStudents} icon={UserX} tone="amber" />
            <StatCard label="Recently Added" value={stats.recentStudents.length} icon={Clock3} tone="slate" />
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="font-semibold text-slate-800">Recent Students</h2>
              <Link to="/students" className="text-sm font-medium text-brand-600 hover:text-brand-700">
                View all
              </Link>
            </div>

            {stats.recentStudents.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No students found."
                  description="Get started by adding your first student."
                  actionLabel="Add Student"
                />
              </div>
            ) : (
              <div className="table-scroll">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                      <th className="px-5 py-3 font-medium">Student</th>
                      <th className="px-5 py-3 font-medium">Email</th>
                      <th className="px-5 py-3 font-medium">Course</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3 font-medium">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentStudents.map((student) => (
                      <tr key={student._id} className="border-b border-slate-50 last:border-0">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
                              {student.profileImage ? (
                                <img src={getImageUrl(student.profileImage)} alt={student.fullName} className="h-full w-full object-cover" />
                              ) : (
                                <User size={14} className="text-slate-400" />
                              )}
                            </div>
                            <span className="font-medium text-slate-700">{student.fullName}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-slate-500">{student.email}</td>
                        <td className="px-5 py-3 text-slate-500">{student.course}</td>
                        <td className="px-5 py-3">
                          <StatusBadge status={student.status} />
                        </td>
                        <td className="px-5 py-3 text-slate-500">{formatDate(student.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
