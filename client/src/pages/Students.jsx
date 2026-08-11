import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import SearchBar from "../components/SearchBar.jsx";
import FilterDropdown from "../components/FilterDropdown.jsx";
import StudentTable from "../components/StudentTable.jsx";
import Pagination from "../components/Pagination.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { getStudents, deleteStudent } from "../services/studentService.js";

const COURSES = ["MCA", "BCA", "B.Tech", "M.Tech", "MBA", "BBA", "M.Sc", "B.Sc"];
const STATUSES = ["Active", "Inactive"];

const Students = () => {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalStudents: 0 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getStudents({
        page,
        limit: 10,
        search: debouncedSearch,
        course,
        status,
      });
      setStudents(res.students);
      setPagination(res.pagination);
    } catch (err) {
      toast.error("Unable to load students.");
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, course, status]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Reset to page 1 whenever a filter or search term changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, course, status]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteStudent(deleteTarget._id);
      toast.success("Student deleted successfully.");
      setDeleteTarget(null);
      fetchStudents();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Unable to delete student.");
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters = Boolean(debouncedSearch || course || status);

  return (
    <DashboardLayout title="Students">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={setSearch} />
          <FilterDropdown label="All Courses" value={course} options={COURSES} onChange={setCourse} />
          <FilterDropdown label="All Status" value={status} options={STATUSES} onChange={setStatus} />
        </div>
        <Link
          to="/students/add"
          className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
        >
          <UserPlus size={16} />
          Add Student
        </Link>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <LoadingSpinner label="Loading students..." />
        </div>
      ) : students.length === 0 ? (
        <EmptyState
          title={hasFilters ? "No students match your search." : "No students found."}
          description={hasFilters ? "Try adjusting your search or filters." : "Get started by adding your first student."}
          actionLabel="Add Student"
        />
      ) : (
        <>
          <StudentTable students={students} onDelete={setDeleteTarget} />
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Are you sure you want to delete this student?"
        description="This action cannot be undone."
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
};

export default Students;
